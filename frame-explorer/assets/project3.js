//(function () {
// ----------------- variables -----------------
var HTMLElement = document.querySelector("html"),
  videoElement = document.querySelector("#video"),
  videoreaderElement = document.querySelector(".videoreader"),
  homepageElement = document.querySelector("#homepage"),
  playerElement = document.querySelector("#player"),
  selectedElementsElement = document.querySelector("#selectedElements"),
  removeBtn = document.querySelector("[remove]"),
  openBtn = document.querySelector("[open]"),
  importBtn = document.querySelector("[import]"),
  savedBtn = document.querySelector("[open-saved]"),
  saveBtn = document.querySelector("[save]"),
  homeBtn = document.querySelector("[home]"),
  editBtn = document.querySelector("[edit]"),
  video_Btn = document.querySelector("[video-]"),
  videoplusBtn = document.querySelector("[videoplus]"),
  captureBtn = document.querySelector("[capture]"),
  frame_Btn = document.querySelector("[frame-]"),
  frameplusBtn = document.querySelector("[frameplus]"),
  playerPauseBtn = document.querySelector("[player][pause]"),
  play_modeBtn = document.querySelector("[play-mode]"),
  setupBtn = document.querySelector("[setup]"),
  fullBtn = document.querySelector("[full]"),
  importActionExecuted = false;
  allList = {
    loadedVideo: [],
    savedVideo: []
  };
// ----------------- functions -----------------
function forEachInNodeList(nodeList, callback, thisArg) {
  if (!nodeList || typeof callback !== "function") {
    return;
  }

  if (typeof nodeList.forEach === "function") {
    nodeList.forEach(callback, thisArg);
    return;
  }

  for (let i = 0; i < nodeList.length; i++) {
    callback.call(thisArg, nodeList[i], i, nodeList);
  }
}
function cleanList(items, key) {
  var viewed = {};
  var result = [];

  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    if (!item || typeof item[key] === "undefined") {
      continue;
    }

    var key2 = String(item[key]);
    if (!Object.prototype.hasOwnProperty.call(viewed, key2)) {
      viewed[key2] = true;
      result.push(item);
    }
  }

  return result;
}
function preventDefaultActionEvent(e) {
  if (!e) return;
  if (!e.preventDefault) return;
  e.preventDefault();
}
function showVideo(e) {
  preventDefaultActionEvent(e);
  homepageElement.setAttribute("hidden", "");
  playerElement.removeAttribute("hidden");
}
function homePage(e) {
  preventDefaultActionEvent(e);
  homepageElement.removeAttribute("hidden");
  playerElement.setAttribute("hidden", "");
}
function addToList(list, item) {
  if (!allList[list]) return;
  if (item === undefined || item === null) return;
  allList[list].push(item);
}

function replaceElementList(list, item, pos) {
  const arr = allList[list];
  if (!arr || item === undefined || item === null) return;
  if (!Number.isInteger(pos) || pos < 1 || pos > arr.length) return;
  arr[pos - 1] = item;
}

function removeElementList(list, pos) {
  const arr = allList[list];
  if (!arr) return;
  if (!Number.isInteger(pos) || pos < 1 || pos > arr.length) return;
  arr.splice(pos - 1, 1);
}

function removeItemList(list, item) {
  const arr = allList[list];
  if (!arr || item === undefined || item === null) return;
  const index = arr.indexOf(item);
  if (index !== -1) {
    arr.splice(index, 1);
  }
}

function clearList(list) {
  if (!allList[list]) return;
  allList[list] = [];
}

function getElementList(list, pos) {
  const arr = allList[list];
  if (!arr) return undefined;
  if (!Number.isInteger(pos) || pos < 1 || pos > arr.length) return undefined;
  return arr[pos - 1];
}

function getLengthList(list) {
  if (!allList[list]) return 0;
  return allList[list].length;
}

function getStringList(list) {
  if (!allList[list]) return "";
  return allList[list].join("");
}

function getList(list) {
  if (!allList[list]) return [];
  return allList[list];
}
function addVideoToList(url, fileName, time, repeat, frameRate, fileSize, lastModified, fileType) {
  if (!url) return;
  if (!fileName) return;
  if (time === undefined || time === null) return;
  if (!frameRate) return;
  if (repeat === undefined || repeat === null) return;
  var toReturn = addToList("loadedVideo", {url, fileName, time, repeat, frameRate, fileSize, lastModified, fileType});
  showImportedVideoInSelect();
  return toReturn;
}
function removeVideo () {
  if (savedBtn.getAttribute("selected") == undefined || savedBtn.getAttribute("selected") == null) {
    removeElementList("loadedVideo", Number(selectedElementsElement.value));
    showImportedVideoInSelect();
  }else{
    removeElementList("savedVideo", Number(selectedElementsElement.value));
    saveEdit();
    showSavedVideoInSelect();
  }
}
function showImportedVideoInSelect() {
  selectedElementsElement.innerHTML = "";
  getList("loadedVideo").forEach(function (a, b){
    c = b + 1;
    selectedElementsElement.innerHTML += '<option id="option' + c + '" value="' + c + '">' + a.fileName + '</option>';
  });
}
function showSavedVideoInSelect() {
  selectedElementsElement.innerHTML = "";
  getList("savedVideo").forEach(function (a, b){
    c = b + 1;
    selectedElementsElement.innerHTML += '<option id="option' + c + '" value="' + c + '">' + a.fileName + '</option>';
  });
}
function appendErrorOption(selectEl, errorMessage) {
  var opt = document.createElement("option");
  opt.value = "error";
  opt.disabled = true;
  opt.className = "error";
  opt.textContent = errorMessage;
  selectedElementsElement.appendChild(opt);
}
function validFile(files) {
  for (var i = 0; i < files.length; i++) {
    var file = files[i];
    try {
      if (file.size === 0) {
        throw new Error("File is empty: " + file.name);
      } else {
        var alternateUrl = URL.createObjectURL(file);
        if (file.size > 5242880) {
          addVideoToList(alternateUrl, file.name, 0, false, 24, file.size, file.lastModified, file.type);
        } else {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = function() {
            addVideoToList(reader.result, file.name, 0, false, 24, file.size, file.lastModified, file.type);
          }
        }
      }
    } catch (importError) {
      appendErrorOption(selectedElementsElement, importError.message || importError);
    }
  }
}
function openVideo(url, time) {
    HTMLElement.setAttribute("wait", "");
    showVideo();
    var videoNode = document.querySelector("video");
    videoNode.src = url;
    videoNode.onloadeddata = function () {
    videoNode.currentTime = time || 0;
  //document.querySelector('input[type="range"]').max = document.querySelector('video').duration;
    HTMLElement.removeAttribute("wait");
  };
}

    function captureFrameToPng(videoNode) {
  if (!videoNode || videoNode.readyState < 2) return;

  var width = videoNode.videoWidth || videoNode.clientWidth;
  var height = videoNode.videoHeight || videoNode.clientHeight;
    
  if (width === 0 || height === 0) return;

  var canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  var ctx = canvas.getContext("2d");

  try {
    ctx.drawImage(videoNode, 0, 0, width, height);
  } catch (e) {
    alert("captureError : CORS Security (Tainted Canvas).");
    return;
  }
    
  var pngDataUrl;
  try {
    pngDataUrl = canvas.toDataURL("image/png");
  } catch (e) {
    alert("Failure in PNG conversion");
    return;
  }
  savePngFile(pngDataUrl);
  canvas.width = 0;
  canvas.height = 0;
  canvas = null;
}
function savePngFile(dataUrl) {
  var a = document.createElement("a");
  var filename = "frame_" + new Date().getTime() + ".png";

  if (typeof a.download !== "undefined") {
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else {
    var imgPreview = document.querySelector("#capturePreview");

    if (!imgPreview) {
      imgPreview = document.createElement("img");
      imgPreview.id = "capturePreview";
      imgPreview.style.display = "block";
      imgPreview.style.maxWidth = "100%";
      imgPreview.style.marginTop = "10px";
      imgPreview.style.border = "2px solid #2196F3";
                        
      var container = document.querySelector("#app") || document.body;
      container.appendChild(imgPreview);
    }

    imgPreview.src = dataUrl;
                
    alert("Capture ready! Press and hold the image at the bottom of the page to save it.");
  }
}



function isFullscreenEnabled () {
  if (typeof document.fullscreenElement !== "undefined") {
    return document.fullscreenElement !== null;
  }
  if (typeof document.webkitFullscreenElement !== "undefined") {
    return document.webkitFullscreenElement !== null;
  }
  return false;
};

function enterFullscreen () {
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  } else if (document.documentElement.webkitRequestFullscreen) {
    document.documentElement.webkitRequestFullscreen();
  }
};

function exitFullscreen () {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
};
function buttonFullscreenEvent () {
  if (isFullscreenEnabled()) {
    exitFullscreen();
    fullBtn.removeAttribute("selected");
  } else {
    enterFullscreen();
    fullBtn.setAttribute("selected", "");
  }
}

function importAction() {
  if (importActionExecuted) return;
  importActionExecuted = true;
  try {
    var d = document.createElement("input");
    d.type = "file";
    d.accept = "video/*";
    d.multiple = true;

    d.style.opacity = "0";
    d.style.pointerEvents = "none";

    d.style.position = "fixed";
    HTMLElement.setAttribute("wait", "");
    document.body.appendChild(d);
    d.click();

    d.addEventListener("change", function (e) {
      try {
        if (e.target.files && e.target.files.length > 0) {
          validFile(e.target.files);
        }
      } catch (error) {
        appendErrorOption(selectedElementsElement, error.message || error);
      } finally {
        if (d.parentNode) d.parentNode.removeChild(d);
        HTMLElement.removeAttribute("wait");
        importActionExecuted = false;
      }
      d.remove();
    });

    d.addEventListener("cancel", function () {
      if (d.parentNode) d.parentNode.removeChild(d);
        HTMLElement.removeAttribute("wait");
        importActionExecuted = false;
        d.remove();
    });
  } catch (importError) {
    appendErrorOption(selectedElementsElement, importError.message || importError);
    importActionExecuted = false;
  }
};
function getSavedFile() {
  var keyInStorage = localStorage.getItem("frameExplorerSavedVideo");
  if (!keyInStorage || keyInStorage == "") keyInStorage = "[]";
  return allList.savedVideo = JSON.parse(keyInStorage);
}
function saveFile() {
  try {
    if (!Number(selectedElementsElement.value)) return;
    if (!getElementList("loadedVideo", Number(selectedElementsElement.value))) return;
    var keyInStorage = localStorage.getItem("frameExplorerSavedVideo");
    if (!keyInStorage) keyInStorage = "[]";
    keyInStorage = JSON.parse(keyInStorage);
    forEachInNodeList(document.querySelectorAll("select option:checked"), function(currentElementInSelect) {
      if (!currentElementInSelect.getAttribute("value")) return;
      if (!getElementList("loadedVideo", Number(currentElementInSelect.getAttribute("value")))) return;
      keyInStorage.push(getElementList("loadedVideo", Number(currentElementInSelect.getAttribute("value"))));
    });
    if (typeof keyInStorage == 'string') {
      keyInStorage = cleanList(JSON.parse(keyInStorage), "fileName");
    }else{
      keyInStorage = cleanList(keyInStorage, "fileName");
    }
    localStorage.setItem("frameExplorerSavedVideo", JSON.stringify(keyInStorage));
    saveBtn.setAttribute("saved", "");
    setTimeout(function () {
      saveBtn.removeAttribute("saved");
    }, 1000);
  } catch (e) {
    appendErrorOption(selectedElementsElement, e.message || e);
  }
}
function saveOpen () {
  savedBtn.setAttribute("selected", "");
  saveBtn.setAttribute("hidden", "");
  importBtn.setAttribute("hidden", "");
  showSavedVideoInSelect();
  savedBtn.onclick = saveClose;
}
function saveClose () {
  savedBtn.removeAttribute("selected"); 
  saveBtn.removeAttribute("hidden");
  importBtn.removeAttribute("hidden");
  showImportedVideoInSelect();
  savedBtn.onclick = saveOpen;
}
function videoOpen () {
  if (!selectedElementsElement.value) return showVideo();
  if (savedBtn.getAttribute("selected") == undefined || savedBtn.getAttribute("selected") == null) {
    if (!getElementList("loadedVideo", Number(selectedElementsElement.value))) return showVideo();
    var videoObject = getElementList("loadedVideo", Number(selectedElementsElement.value));
    openVideo(videoObject.url, videoObject.time);
  } else {
    if (!getElementList("savedVideo", Number(selectedElementsElement.value))) return showVideo();
    var videoObject = getElementList("savedVideo", Number(selectedElementsElement.value));
    openVideo(videoObject.url, videoObject.time);
  }
}
function saveEdit() {
  if (!getList("savedVideo")) return;
  localStorage.setItem("frameExplorerSavedVideo", JSON.stringify(getList("savedVideo")));
}
// ----------------- events -----------------
homeBtn.onclick = homePage;
openBtn.onclick = videoOpen;
fullBtn.onclick = buttonFullscreenEvent;
importBtn.onclick = importAction;
removeBtn.onclick = removeVideo;
saveBtn.onclick = saveFile;
savedBtn.onclick = saveOpen;
// ----------------- action -----------------
getSavedFile();
//})();