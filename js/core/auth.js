/* ==========================================================================
   Study.Hub Account & Login System (Privacy-First Local Auth + Backup Sync)
   Uses Web Crypto API salted SHA-256 hashing so passwords are never stored
   in plain text. Isolates each account's progress on shared devices and
   supports portable JSON backup export/restore between school & home.
   ========================================================================== */

(function () {
  "use strict";

  const ACCOUNTS_KEY = "studyhub_accounts_v1";
  const ACTIVE_KEY = "studyhub_active_account_id";

  function readAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeAccounts(list) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function randomHex(bytes) {
    const arr = new Uint8Array(bytes || 16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function hashPassword(password, salt) {
    const input = salt + "::" + String(password);
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Clean deterministic fallback if subtle crypto is unavailable on insecure origin
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function normalizeIdentifier(id) {
    return String(id || "").trim().toLowerCase();
  }

  function getInitials(name, fallback) {
    const parts = String(name || fallback || "ST").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return String(parts[0] || "ST").slice(0, 2).toUpperCase();
  }

  const Auth = {
    getAccounts() {
      return readAccounts().map((a) => ({
        id: a.id,
        name: a.name,
        identifier: a.identifier,
        createdAt: a.createdAt,
        initials: getInitials(a.name, a.identifier)
      }));
    },

    getCurrentUser() {
      const activeId = localStorage.getItem(ACTIVE_KEY);
      if (!activeId) return null;
      const found = readAccounts().find((a) => a.id === activeId);
      if (!found) return null;
      return {
        id: found.id,
        name: found.name,
        identifier: found.identifier,
        createdAt: found.createdAt,
        initials: getInitials(found.name, found.identifier)
      };
    },

    async register({ name, identifier, password, nceaLevel, schoolId, keepGuestData }) {
      const cleanName = String(name || "").trim().slice(0, 50);
      const cleanId = normalizeIdentifier(identifier);
      const cleanPw = String(password || "");

      if (cleanName.length < 2) return { ok: false, error: "Please enter your name (at least 2 characters)." };
      if (cleanId.length < 3) return { ok: false, error: "Please enter a username or email (at least 3 characters)." };
      if (cleanPw.length < 6) return { ok: false, error: "Password must be at least 6 characters long." };

      const accounts = readAccounts();
      if (accounts.some((a) => a.identifier === cleanId)) {
        return { ok: false, error: "An account with that username or email already exists on this device. Try signing in instead." };
      }

      const salt = randomHex(16);
      const passwordHash = await hashPassword(cleanPw, salt);
      const id = "acct_" + Date.now().toString(36) + "_" + randomHex(4);

      const newAcct = {
        id,
        name: cleanName,
        identifier: cleanId,
        salt,
        passwordHash,
        createdAt: new Date().toISOString()
      };
      accounts.push(newAcct);
      writeAccounts(accounts);

      const wasGuest = !localStorage.getItem(ACTIVE_KEY);
      if (wasGuest && keepGuestData !== false && window.StudyHubStore && typeof window.StudyHubStore.migrateGuestToAccount === "function") {
        window.StudyHubStore.migrateGuestToAccount(id, {
          name: cleanName,
          nceaLevel: nceaLevel || "L2",
          schoolId: schoolId || "wscw"
        });
      }

      localStorage.setItem(ACTIVE_KEY, id);
      if (window.StudyHubStore) {
        window.StudyHubStore.updateProfile({
          name: cleanName,
          nceaLevel: nceaLevel || window.StudyHubStore.getProfile().nceaLevel || "L2",
          schoolId: schoolId || window.StudyHubStore.getProfile().schoolId || "wscw"
        });
      }

      document.dispatchEvent(new CustomEvent("studyhub:auth-changed", { detail: { user: this.getCurrentUser() } }));
      return { ok: true, user: this.getCurrentUser() };
    },

    async signIn({ identifier, password }) {
      const cleanId = normalizeIdentifier(identifier);
      const cleanPw = String(password || "");
      if (!cleanId || !cleanPw) return { ok: false, error: "Enter both your username/email and password." };

      const accounts = readAccounts();
      const found = accounts.find((a) => a.identifier === cleanId);
      if (!found) return { ok: false, error: "No account found matching that username or email on this device." };

      const attemptHash = await hashPassword(cleanPw, found.salt);
      if (attemptHash !== found.passwordHash) {
        return { ok: false, error: "Incorrect password. Please try again." };
      }

      localStorage.setItem(ACTIVE_KEY, found.id);
      if (window.StudyHubStore && !window.StudyHubStore.getProfile().name) {
        window.StudyHubStore.updateProfile({ name: found.name });
      }
      document.dispatchEvent(new CustomEvent("studyhub:auth-changed", { detail: { user: this.getCurrentUser() } }));
      return { ok: true, user: this.getCurrentUser() };
    },

    signOut() {
      const prev = this.getCurrentUser();
      localStorage.removeItem(ACTIVE_KEY);
      if (prev && window.StudyHubStore) {
        const gp = window.StudyHubStore.getProfile();
        if (gp.name === prev.name) window.StudyHubStore.updateProfile({ name: "" });
      }
      document.dispatchEvent(new CustomEvent("studyhub:auth-changed", { detail: { user: null } }));
    }
  };

  window.StudyHubAuth = Auth;
})();
