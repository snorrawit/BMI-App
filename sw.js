self.addEventListener("install", event => {
event.waitUntil(
caches.open("health-bmi-cache").then(cache => {
return cache.addAll([
"/",
"index.html"
]);
})
);
});
