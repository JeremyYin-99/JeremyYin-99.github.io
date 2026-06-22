type Bib = {
  title: string;
  authors?: string;
  year?: string;
  doi?: string;
};

export function toBibtex(b: Bib) {
  const key = `${(b.authors || 'unknown').split(',')[0].replace(/\s+/g, '')}${b.year || ''}`;
  const authors = (b.authors || '').replace(/ and /g, ' and ');
  return `@article{${key},\n  title = {${b.title}},\n  author = {${authors}},\n  year = {${b.year || ''}},\n  doi = {${b.doi || ''}}\n}`;
}

export default toBibtex;
