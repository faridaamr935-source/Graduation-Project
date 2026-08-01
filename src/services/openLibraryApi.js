import axios from "axios";

const BASE_URL = "https://openlibrary.org";
const COVER_URL = "https://covers.openlibrary.org/b";

export async function searchBooks(query, limit = 20) {
  const res = await axios.get(`${BASE_URL}/search.json`, {
    params: { q: query, limit },
  });
  return res.data.docs;
}

export async function getBooksBySubject(subject, limit = 20) {
  const res = await axios.get(`${BASE_URL}/subjects/${subject}.json`, {
    params: { limit },
  });
  return res.data.works;
}

export async function getBookDetails(workKey) {
  const res = await axios.get(`${BASE_URL}${workKey}.json`);
  return res.data;
}

export function getCoverUrl(coverId, size = "M") {
  if (!coverId) {
    return "https://placehold.co/300x450/EDE1CF/5C3A21?text=No+Cover";
  }
  return `${COVER_URL}/id/${coverId}-${size}.jpg`;
}