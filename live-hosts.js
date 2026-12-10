/* Host phone numbers for L09.
   To add or remove a host, edit HOSTS, then publish the site.
   Write each number in international form, for example +972504412944 or
   +819037748191. A visitor can type it internationally (+81..., 0081...) or in
   local form: a number that starts with a single 0 is checked as both an
   Israeli (+972) and a Japanese (+81) number. */
(function () {
  var HOSTS = [
    "+972504412944",
    "+972546668902",
    "+819037748191"
  ];
  var LOCAL_PREFIXES = ["972", "81"];

  function digits(value) {
    var d = String(value || "").replace(/\D/g, "");
    if (d.indexOf("00") === 0) d = d.slice(2);
    if (d.charAt(0) === "0") d = "972" + d.slice(1);
    return d;
  }

  // Every international form the typed number could stand for.
  function candidates(value) {
    var d = String(value || "").replace(/\D/g, "");
    if (!d) return [];
    if (d.indexOf("00") === 0) return [d.slice(2)];
    if (d.charAt(0) === "0") {
      return LOCAL_PREFIXES.map(function (prefix) { return prefix + d.slice(1); });
    }
    return [d];
  }

  function allows(value) {
    var keys = candidates(value);
    var i, j;
    for (i = 0; i < HOSTS.length; i++) {
      var host = String(HOSTS[i]).replace(/\D/g, "");
      for (j = 0; j < keys.length; j++) {
        if (keys[j] === host) return true;
      }
    }
    return false;
  }

  window.ForumetroLiveHosts = { allows: allows, digits: digits };
})();
