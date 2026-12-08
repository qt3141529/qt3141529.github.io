// Function to load the page
function loadPage(page, event = null) {
    if (event) event.preventDefault();

    // Push the new state to the history
    history.pushState({ page }, "", page === "/" ? "/" : "/" + page);

    // Redirect to the new page
    if (page === "/") {
        location.href = "/";  // For home (index), just redirect to the root
    } else {
        location.href = page + ".html";  // For other pages, append .html
    }
}


// // Create the cursor image element dynamically
// function createCursor() {
//     const cursor = document.createElement("img");
//     cursor.id = "cursor";
//     cursor.src = "images/sushi.png";
//     cursor.alt = "Cursor";
//     document.body.appendChild(cursor);

//     const offsetX = 20;
//     const offsetY = 20;

//     // Move the cursor element based on mouse movement
//     document.addEventListener('mousemove', (e) => {
//         cursor.style.left = `${e.pageX + offsetX - cursor.offsetWidth / 2}px`;
//         cursor.style.top = `${e.pageY + offsetY - cursor.offsetHeight / 2}px`;
//         cursor.style.visibility = 'visible'; // Ensure it’s visible when moving
//     });

//     // Hide the cursor when hovering over the navigation
//     document.querySelector('nav').addEventListener('mouseover', () => {
//         cursor.style.visibility = 'hidden';
//     });

//     // Show the cursor when leaving the navigation
//     document.querySelector('nav').addEventListener('mouseout', () => {
//         cursor.style.visibility = 'visible';
//     });
// }

// // Ensure cursor is created when the page is loaded
// createCursor();

// Blog post loading

const homeMarkup = document.querySelector('#container')?.innerHTML;

function loadBlogPost(slug, event) {
  if (event) {
    event.preventDefault();
    history.pushState({ slug }, '', `/${slug}`);
  }

  const isJapanese = document.documentElement.lang === 'ja';

  // Choose the correct post file
  const postFile = isJapanese ? `posts/${slug}.ja.html` : `posts/${slug}.html`;

  fetch(postFile)
    .then(res => {
      if (!res.ok) throw new Error("Post not found");
      return res.text();
    })
    .then(html => {
      document.querySelector('#container').innerHTML = `
        <div class="post-content">
          <a href="/" id="back-to-index" onclick="goBack(); return false;">← Back</a>
          ${html}
        </div>
      `;
    })
    .catch(error => {
      console.error('Unable to load post:', error);
      document.querySelector('#container').innerHTML = "<p>404</p>";
    });
}

function renderRoute() {
  const slug = window.location.pathname.replace(/^\/|\/$/g, '');

  if (slug && slug !== 'index.html' && slug !== 'index.ja.html') {
    loadBlogPost(slug);
  } else if (homeMarkup) {
    document.querySelector('#container').innerHTML = homeMarkup;
    setupLanguageSwitcher();
  }
}

function setupLanguageSwitcher() {
  const enBtn = document.getElementById('lang-en');
  const jaBtn = document.getElementById('lang-ja');

  if (enBtn && jaBtn) {
    enBtn.addEventListener('click', function() {
      if (window.location.pathname.endsWith('.ja.html')) {
        window.location.href = window.location.pathname.replace('.ja.html', '.html');
      }
    });
    jaBtn.addEventListener('click', function() {
      if (!window.location.pathname.endsWith('.ja.html')) {
        if (window.location.pathname.endsWith('.html')) {
          window.location.href = window.location.pathname.replace('.html', '.ja.html');
        } else {
          // fallback: if no .html, go to index.ja.html
          window.location.href = '/index.ja.html';
        }
      }
    });
  }
}

// Language switcher and clean post routes
window.addEventListener('popstate', renderRoute);
renderRoute();

function goBack() {
  history.pushState({}, '', '/');
  renderRoute();
}
