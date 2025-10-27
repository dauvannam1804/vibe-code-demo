export default {
  spec_dir: "tests",
  spec_files: [
    "unit/test-app.js"
  ],
  helpers: [
    "helpers/dom-setup.js",
    "../src/app.js"
  ],
  env: {
    stopSpecOnExpectationFailure: false,
    random: true,
    forbidDuplicateNames: true
  }
}
