// Docs templates (formerly Jade, now Pug - the maintained successor of Jade)
var gulp = require('gulp'),
    plumber = require('gulp-plumber'),
    pug = require('gulp-pug');

var filters = {
    code: function (block) {
        return block
            .replace( /\&hellip;/g, '…'  )
            .replace( /&/g, '&amp;'  )
            .replace( /</g, '&lt;'   )
            .replace( />/g, '&gt;'   )
            .replace( /"/g, '&quot;' )
            .replace( /#/g, '&#35;'  )
            .replace( /\\/g, '\\\\'  );
    }
};

module.exports = {
    ru: function jadeRu() {
        return gulp.src('docs/pug/pages/index-ru.pug')
            .pipe(plumber())
            .pipe(pug({
                filters: filters,
                data: {
                    lang: 'ru'
                }
            }))
            .pipe(gulp.dest('docs/'));
    },
    en: function jadeEn() {
        return gulp.src('docs/pug/pages/index.pug')
            .pipe(plumber())
            .pipe(pug({
                filters: filters,
                data: {
                    lang: 'en'
                }
            }))
            .pipe(gulp.dest('docs/'));
    }
};
