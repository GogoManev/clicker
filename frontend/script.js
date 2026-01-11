let clicks = 0,
    cookiePic, counterElement,
    updButton, refresh, autoClickButton,
    boost = 1,
    isAutoClickEnabled = 0;

function onBodyLoad() {
    //kartina
    cookiePic = document.getElementById("cookiePic1");
    cookiePic.onclick = oncookiePicClick;
    //refresh
    refresh = document.getElementById("refreshId")
    refresh.onclick = refresvane;
    //tochki
    counterElement = document.getElementById("counterId");
    counterElement.innerHTML = clicks
    //upgrade
    updButton = document.getElementById("butonNzId");
    updButton.onclick = updateClick;
    //autoclicker
    autoClickButton = document.getElementById("autoclickerId");
    autoClickButton.onclick = autoClickEnable;

    fetch("http://backend-service:3000/state")
        .then(res => res.json())
        .then(data => {
            clicks = data.clicks;
            boost = data.boost;
            isAutoClickEnabled = data.autoclick;

            counterElement.innerHTML = clicks;
            if (isAutoClickEnabled == 1) {
                autoClickButton.innerHTML = "Autoclicker Enabled";
            }
        });

}

function oncookiePicClick() {
    clicks = Number(clicks) + Number(boost);
    counterElement.innerHTML = clicks;
    saveState();
}

function updateClick() {
    if (clicks >= 20 * boost * boost) {
        clicks = Number(clicks) - Number(20 * boost * boost)
        boost++;
        saveState();
    }
}

function refresvane() {
    clicks = 0;
    boost = 1;
    isAutoClickEnabled = 0;
    autoClickButton.innerHTML = " AutoClicker (-200 points) ";
    saveState();
}

function autoClickEnable() {
    if (clicks >= 200) {
        clicks = Number(clicks) - Number(200)
        isAutoClickEnabled = 1;
        autoClickButton.innerHTML = "Autoclicker Enabled";
        saveState();
    }
}

function update() {
    counterElement.innerHTML = clicks;
    updButton.innerHTML = "+1 Point (-" + 20 * boost * boost + " points)";
}

function autoClicking() {
    if (isAutoClickEnabled == 1) {
        clicks++;
        autoClickButton.innerHTML = "Autoclicker Enabled";
        saveState();
    }
}

function saveState() {
    fetch("http://localhost:3000/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            clicks,
            boost,
            autoclick: isAutoClickEnabled
        })
    });
}


setInterval(autoClicking, 750);
setInterval(update, 100);
