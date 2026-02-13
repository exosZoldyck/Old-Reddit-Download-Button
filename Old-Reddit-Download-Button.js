// ==UserScript==
// @name        Old Reddit Video/GIF/Image Download Button
// @namespace   Violentmonkey Scripts
// @icon        https://www.reddit.com/favicon.ico
// @version     1.0
// @author      exosZoldyck
// @description Adds a download button to Old Reddit posts that automatically forwards you to RapidSave for easy and quick downloads
// @supportURL
// @license
// @match       http*://old.reddit.com/r/*/comments/*
// @grant       none
// @downloadURL
// @updateURL
// @supportURL
// ==/UserScript==

(function () {

    const postButtonsUListElement = document.querySelector('ul.buttons');
    if(postButtonsUListElement == undefined) return;

    postButtonsUListElement.innerHTML += `
        <li>
            <a style="cursor: pointer" onclick='window.open("https://redditsave.com/info?url=${encodeURIComponent(encodeURI(window.location))}", "_blank")'>download</a>
        </li>
    `;

})();