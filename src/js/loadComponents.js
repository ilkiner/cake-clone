export async function loadComponent(id, file) {
  const target = document.getElementById(id);
  if (!target) return;

  try {
    const res = await fetch(`/components/${file}`);
    const html = await res.text();
    target.innerHTML = html;
  } catch (err) {
    console.error("Component load error:", file, err);
  }
}
