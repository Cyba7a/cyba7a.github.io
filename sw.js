self.addEventListener("notificationclick", function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(l){ return l.length ? l[0].focus() : self.clients.openWindow("./"); }));
});
