addEventListener('fetch', (event) => {
  const cookies = event.request.headers.get('Cookie') || '';
  var match = cookies?.match(new RegExp('(^| )' + 'cf' + '=([^;]+)'))?.[2];

  event.respondWith(
    handleRequest(event.request, match).catch(
      (err) => new Response(err.stack, { status: 500 }),
    ),
  );
});

async function handleRequest(req, cookie) {
  var URI = new URL(req.url);

  if (cookie) {
    // Formats branch names
    // https://developers.cloudflare.com/pages/platform/preview-deployments/#preview-aliases
    const previewAlias = cookie.substring(0, 28).replaceAll('/', '-');
    URI.hostname = `${previewAlias}.card-dashboard-v2-staging.pages.dev`;
  }

  const res = await fetch(URI, req);
  return new HTMLRewriter().on('body', new ElementHandler()).transform(res);
}

class ElementHandler {
  element(element) {
    element.before(
      `
      <div id="cookie-container" style="background-color: rgba(0, 0, 0, 0.6); display: flex; padding: 8px; padding-left: 24px; position: absolute; width: 100%; z-index: 1;">
        <style>
          #cookie-container {
            align-items: stretch;
          }
          #cookie-close {
            line-height: 20px !important;
            letter-spacing: 0 !important;
            font-size: 16px !important;
          }
          @media (max-width: 640px) {
            #cookie-close {
              position: absolute;
              top: 12px;
              right: 12px;
            }
            #cookie-container {
              align-items: flex-end;
              height: 88px;
            }
          }
        </style>
        <p style="align-self: center; color: white; margin: 0; margin-right: 8px;">You're hitting <span id="cookie"></span></p>
        <form name="cookieForm" onsubmit="cloudflareCookie(event)">
          <input id="cookie-input" name="cookie" style="border: solid 2px #0d0b2333; background-color: white; padding: 4px;" />
        </form>
        <button id="reset-button" type="button" onclick="deleteCookie()" style="border: none; display: none; margin-left: 8px; margin-right: 8px; padding: 1px 6px;">Back to Staging</button>
        <button id="cookie-close" onclick="clickToCollapse()" style="background: transparent; border: none; color: white; margin-left: auto; cursor: pointer;">[Esc. or tap to minimize]</button>
        <script>
          const cookie = document.cookie?.match(new RegExp('(^| )' + 'cf' + '=([^;]+)'))?.[2];
          if (cookie) {
            document.getElementById('cookie').innerText = 'a preview branch. Cookie: ' + cookie;
            document.getElementById('reset-button').style.display = 'block';
          } else {
            document.getElementById('cookie').innerText = 'staging. Enter a branch name to view a specific preview deploy.';
          }

          function cloudflareCookie(event) {
            event.preventDefault();

            const formData = new FormData(event.target);
            const cookie = formData.get('cookie');

            document.cookie = "cf=" + (cookie.substring(0, 28).replaceAll('/', '-') || "") + "; path=/";

            document.getElementById('cookie').innerText = 'a preview branch. Cookie: ' + cookie;
            document.getElementById('cookie-input').value = ''

            window.location.reload();
          }

          function deleteCookie() {
            document.getElementById('cookie').innerText = 'staging. Enter a branch name to view a specific preview deploy.';
            document.cookie = 'cf=; Max-Age=-99999999;'; 
            window.location.reload();
          }

          function clickToCollapse() {
            collapse();
          }
          
          function collapse() {
            let display = document.getElementById('cookie-container').style.display

            if (display === 'flex') {
              document.getElementById('cookie-container').style.display = 'none';
                
              const pin = document.createElement('span');
              pin.id = 'mini-cookie'
              pin.innerText = (cookie) ? cookie : 'staging';
              pin.style.color = 'white';
              pin.style.position = 'absolute';
              pin.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
              pin.style.padding = '8px';
              pin.style.zIndex = '1';

              document.body.prepend(pin)
            } else {
              document.getElementById('cookie-container').style.display = 'flex';
              document.getElementById('mini-cookie').remove();
            }
          }
                
          document.onkeydown = function (evt) {
            evt = evt || window.event;
            var isEscape = false;
            if ("key" in evt) {
              isEscape = (evt.key === "Escape" || evt.key === "Esc");
            } else {
              isEscape = (evt.keyCode === 27);
            }
                  
            if (isEscape) {
              collapse();
            } 
          };
        </script>
      </div>
    `,
      { html: true },
    );
  }
}
