const updatetime = () => {
    let now = new Date().toLocaleTimeString()
    document.getElementById("clock").textContent = now
}
setInterval(updatetime,1000)