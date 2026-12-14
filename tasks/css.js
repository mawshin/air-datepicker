var gulp = require('gulp'),
    rename = require('gulp-rename'),
    sass = require('gulp-sass')(require('sass')),
    postcss = require('gulp-postcss'),
    autoprefixer = require('autoprefixer')({ overrideBrowserslist: ['last 2 versions'] }),
    clone = require('gulp-clone'),
    minify = require('gulp-clean-css'),
    concat = require('gulp-concat'),
    merge = require('ordered-read-streams');

module.exports = function css() {
    var stream = gulp.src('src/sass/*.scss')
        .pipe(concat('datepicker.scss'))
        .pipe(sass().on('error', sass.logError))
        .pipe(postcss([autoprefixer]));

    var minified = stream.pipe(clone())
        .pipe(minify())
        .pipe(rename('datepicker.min.css'))
        .pipe(gulp.dest('dist/css'));

    var full = stream.pipe(clone())
        .pipe(rename('datepicker.css'))
        .pipe(gulp.dest('dist/css'));

    return merge([minified, full]);
};
