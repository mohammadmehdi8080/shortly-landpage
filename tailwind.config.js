/** @type {import('tailwindcss').Config} */
module.exports = {
      content: [
            "./public/**/*.html",       // برای فایل‌های HTML داخل public
            "./src/**/*.{html,js}",     // برای فایل‌های HTML یا JS داخل src
      ],
      theme: {
            screens: {
                  sm: '576px',
                  md: '768px',
                  lg: '992px',
                  xl: '1280px',
            },
            extend: {
                  colors: {
                        cyan: 'hsl(180, 66%, 49%)',
                        cyanLight: 'hsl(180, 66%, 69%)',
                        darkViolet: 'hsl(257, 27%, 26%)',
                        red: 'hsl(0, 87%, 67%)',
                        grayishViolet: 'hsl(257, 7%, 63%)',
                        veryDarkBlue: 'hsl(255, 11%, 22%)',
                        veryDarkViolet: 'hsl(260, 8%, 14%) ',
                  },
                  fontFamily: {
                        sans: ["Nunito-Medium"]
                  }
            },


      },
      plugins: [],
      darkMode: "class"
}
