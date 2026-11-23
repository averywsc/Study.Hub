/* ==========================================================================
   Study.Hub Legacy Compatibility Entry Point
   Core application logic has been modularised into:
   - js/data/ (wscw-courses.js, schools.js, resources.js, curriculum.js, questions.js)
   - js/core/ (storage.js, search.js, shell.js)
   - js/pages/ (dashboard.js, curriculum-page.js, standard-page.js,
                practice-page.js, ncea-guide-page.js, group-finder-page.js,
                resources-page.js, teacher-page.js)
   This file is retained so any legacy reference to js/main.js does not 404.
   ========================================================================== */
(function () {
  "use strict";
  if (window.StudyHubStore) {
    window.StudyHubStore.applyAppearance();
  }
})();
