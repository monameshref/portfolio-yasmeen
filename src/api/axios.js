import axios from 'axios';
// Ready for a contact form or CMS later. Set VITE_API_URL in .env
export default axios.create({ baseURL: import.meta.env.VITE_API_URL || '', timeout: 10000 });
