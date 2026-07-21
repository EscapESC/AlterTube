browser.webRequest.onBeforeRequest.addListener(
  function(details) {
    return {
      cancel: true
    };
  },
  {
    urls: [
      "*://*.youtube.com/*.js*",
      "*://*.youtube.com/*/*.js*",
      "*://*.ytimg.com/*.js*"
    ],
    types: [
      "script"
    ]
  },
  [
    "blocking"
  ]
);
