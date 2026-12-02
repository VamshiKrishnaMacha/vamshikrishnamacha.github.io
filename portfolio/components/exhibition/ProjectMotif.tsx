const paths = [
  "M13 22h22l16 16h26M13 38h64M13 54h22l16-16",
  "M12 12h65v49H12zM12 24h65M23 35l12 9-12 9zm26 1h17m-17 8h12m-12 8h15",
  "M13 28l23-12 23 12-23 12zm11 14 12 7 23-12m-35 14 12 8 23-12m5-16h14m-14 8h14m-14 8h14",
  "M29 24c0-12 26-12 26 0 0 10-23 8-23 20 0 14 27 14 27 0 0-10-23-9-30-20z",
  "M12 44h16l7-17 11 29 6-12h26M12 14h66v49H12z",
  "M15 57V44h11v13m7 0V33h11v24m7 0V21h11v36m7 0V11h11v46M13 63h70",
  "M44 37c-15 0-24-10-21-20 11-3 21 5 21 20zm0 0c0-17 9-25 21-24 5 14-6 24-21 24zm0 0c-16 0-22 8-21 17 12 3 21-4 21-17zm0 0c0 15 9 22 21 18 3-12-7-18-21-18zm0 0v27",
];

export function ProjectMotif({ index }: { index: number }) {
  return <svg aria-hidden="true" className="project-motif" data-motif={index} viewBox="0 0 90 74" fill="none">
    <path d={paths[index % paths.length]} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}
