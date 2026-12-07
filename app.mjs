import { courses, releaseAssetName } from "./courses.mjs";

const home = document.querySelector("#home");
const homeTitle = document.querySelector("#home-title");
const catalog = document.querySelector("#catalog");
const documentCard = catalog.querySelector(".document-card");
const courseView = document.querySelector("#course");
const courseTitle = document.querySelector("#course-title");
const lessonList = document.querySelector("#lesson-list");
const player = document.querySelector("#player");
const playerTitle = document.querySelector("#player-title");
const video = document.querySelector("#lesson-video");
const playerError = document.querySelector("#player-error");
const releaseBase = document.documentElement.dataset.videoRelease;

for (const course of courses) {
  const card = document.createElement("li");
  card.className = "card";
  card.innerHTML = `
    <div class="card-cover" aria-hidden="true">
      <span class="cover-art"></span>
      <span class="cover-icon play-icon"></span>
    </div>
    <div class="card-body">
      <p class="item-type">Khóa học video</p>
      <h3></h3>
      <a class="card-link">Xem bài học <span aria-hidden="true">↗</span></a>
    </div>
  `;
  card.querySelector(".card-cover").classList.add(course.cover);
  card.querySelector("h3").textContent = course.title;

  const link = card.querySelector("a");
  link.href = "#" + course.id;
  link.setAttribute("aria-label", "Xem bài học · " + course.title);
  catalog.insertBefore(card, documentCard);
}

function openPlayer(lesson) {
  playerTitle.textContent = lesson.title;
  playerError.hidden = true;
  player.showModal();
  video.src = releaseBase ? new URL(releaseAssetName(lesson), releaseBase).href : lesson.url;
  video.play().catch(() => {
    // If autoplay is blocked, the learner can still use the video controls.
  });
}

function closePlayer() {
  if (!player.open) return;

  video.pause();
  video.removeAttribute("src");
  video.load();
  player.close();
}

function showPage(moveFocus) {
  closePlayer();
  const course = courses.find(({ id }) => location.hash === "#" + id);
  home.hidden = Boolean(course);
  courseView.hidden = !course;

  if (course) {
    courseTitle.textContent = course.title;
    const lessonRows = course.lessons.map((lesson) => {
      const row = document.createElement("li");
      const button = document.createElement("button");
      button.className = "lesson-button";
      button.type = "button";
      button.innerHTML = '<span class="cover-icon play-icon" aria-hidden="true"></span><span class="lesson-name"></span><span aria-hidden="true">↗</span>';
      button.querySelector(".lesson-name").textContent = lesson.title;
      button.addEventListener("click", () => openPlayer(lesson));
      row.append(button);
      return row;
    });
    lessonList.replaceChildren(...lessonRows);
  }

  if (moveFocus) {
    window.scrollTo(0, 0);
    (course ? courseTitle : homeTitle).focus({ preventScroll: true });
  }
}

document.querySelector("#close-player").addEventListener("click", closePlayer);
player.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePlayer();
});
video.addEventListener("error", () => {
  if (player.open && video.hasAttribute("src")) playerError.hidden = false;
});
window.addEventListener("hashchange", () => showPage(true));
showPage(false);
