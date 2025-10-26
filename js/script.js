// Basic Talent Tracker functionality
const form = document.getElementById("talentForm");
const list = document.getElementById("talentList");

// Load existing talents from localStorage
document.addEventListener("DOMContentLoaded", loadTalents);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const skill = document.getElementById("skill").value.trim();

  if (!name || !skill) {
    alert("⚠️ Please fill in both fields!");
    return;
  }

  const talent = { name, skill };
  addTalentToList(talent);
  saveTalent(talent);
  
  // Success alert
  alert("✅ Talent added successfully!");
  
  form.reset();
});

function addTalentToList(talent) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span><strong>${talent.name}</strong> - ${talent.skill}</span>
    <button onclick="deleteTalent(this)">❌ Delete</button>
  `;
  list.appendChild(li);
}

function saveTalent(talent) {
  let talents = JSON.parse(localStorage.getItem("talents")) || [];
  talents.push(talent);
  localStorage.setItem("talents", JSON.stringify(talents));
}

function loadTalents() {
  let talents = JSON.parse(localStorage.getItem("talents")) || [];
  talents.forEach(addTalentToList);
}

function deleteTalent(btn) {
  const li = btn.parentElement;
  const nameSkill = li.querySelector("span").innerText;

  // Confirmation before delete
  if (confirm(`Are you sure you want to delete "${nameSkill}"?`)) {
    li.remove();

    // Remove from localStorage
    let talents = JSON.parse(localStorage.getItem("talents")) || [];
    talents = talents.filter(
      (t) => `${t.name} - ${t.skill}` !== nameSkill
    );
    localStorage.setItem("talents", JSON.stringify(talents));

    alert("Talent deleted successfully!");
  }
}
