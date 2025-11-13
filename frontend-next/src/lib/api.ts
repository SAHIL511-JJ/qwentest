const BASE = process.env.NEXT_PUBLIC_API_BASE;

export const getProjects = () =>
  fetch(`${BASE}/projects`).then((res) => res.json());

export const getExperience = () =>
  fetch(`${BASE}/experience`).then((res) => res.json());
