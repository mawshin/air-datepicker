var gulp = require('gulp'),
    sass = require('gulp-sass')(require('sass')),
    postcss = require('gulp-postcss'),
    autoprefixer = require('autoprefixer')({ overrideBrowserslist: ['last 2 versions'] }),
    minify = require('gulp-clean-css'),
    concat = require('gulp-concat');

module.exports = function cssPage() {
    return gulp.src('docs/sass/init.scss')
        .pipe(concat('style.css'))
        .pipe(sass().on('error', sass.logError))
        .pipe(postcss([autoprefixer]))
        .pipe(minify())
        .pipe(gulp.dest('docs/css'));
};
