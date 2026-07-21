document.documentElement.innerHTML = "";

async function loadPage(filePath){
  const url = browser.runtime.getURL("pages/"+filePath);

  const response = await fetch(url);
  const html = await response.text();

  console.log(html);
  document.documentElement.innerHTML = html

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  doc.querySelectorAll("script").forEach(oldScript => {
      const newScript = document.createElement("script");
      for (const attr of oldScript.attributes) {
          newScript.setAttribute(attr.name, attr.value);
      }
      newScript.textContent = oldScript.textContent;
      document.body.appendChild(newScript);
  });
}

function decidePage(){
  const path = window.location.pathname;
  switch (path) {
    case "/":
        loadPage("homepage.html");
      break;
    case "/watch":
        loadPage("watchpage.html");
    default:
      break;
  }
  console.log(path);
}

window.addEventListener(
  "load",
  function() {
    decidePage();
  }
);
