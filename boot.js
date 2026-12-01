// Loading screen (a separate file: the Windows app does not run scripts written inside the page)
(function () {
        window.__bootT = Date.now();
        try { var t = (JSON.parse(localStorage.getItem('f3d-camera') || '{}').theme) || 'dark';
          if (t === 'light' || (t === 'auto' && matchMedia('(prefers-color-scheme: light)').matches)) document.getElementById('boot').className = 'light'; } catch (e) {}
        setTimeout(function () { var b = document.getElementById('boot'); if (b) b.classList.add('done'); }, 20000); // never get stuck
        // The intro only counts once it's really on screen: the Windows app loads the page while its window is still
        // hidden, so the animation waits (paused) until the window shows, then the app waits for it to finish.
        var boot = document.getElementById('boot');
        window.__bootGate = new Promise(function (done) {
          var started = false;
          function start() {
            if (started) return; started = true;
            boot.classList.remove('bhold');
            var t0 = Date.now(), animDone = false;
            var bar = boot.querySelector('.bar i');
            bar.addEventListener('animationend', function () { animDone = true; });
            (function check() {
              var el = Date.now() - t0;
              if ((animDone && el >= 3200) || el >= 7000) setTimeout(done, 350); // short pause on the finished logo
              else setTimeout(check, 50);
            })();
          }
          if (window.desktop) {
            boot.classList.add('bhold');
            (function wait(n) {
              if (document.hasFocus() || n > 120) start(); // shown and focused (or after 6 s, start anyway)
              else setTimeout(function () { wait(n + 1); }, 50);
            })(0);
          } else start();
        });
      })();
