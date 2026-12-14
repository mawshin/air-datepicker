var gulp = require('gulp'),
    wrap = require('gulp-wrap');

module.exports = function i18n() {
    return gulp.src('src/js/i18n/*.js')
        .pipe(wrap(';(function ($) { <%=contents%> })(jQuery);'))
        .pipe(gulp.dest('dist/js/i18n'));
};
