// Public project settings. These are safe to ship in the app: the publishable key
// only grants what the database's row-level security rules allow.
export const SUPABASE_URL = 'https://velhvzupamhlhbriyreq.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_B8kqdxUSnhjSjzOFSbLJiQ_3x7psKC7';
export const STRIPE_PUBLISHABLE_KEY = 'pk_live_51UWfXqA2ow9bJ7z2bOW2sMYBXHGtqiD9Iv4ZCK3aPj0FMEbFsWsjQLY1GgIehqagxihwfRsbwPNCMd5EMUmyjInR00oJEbTBiY'; // live mode — must match the live STRIPE_SECRET_KEY in Supabase

// Sample (fictional) instructors, planes, schools, reviews, bookings and student
// records. Off in the shipped app: people only see real listings and their own data.
// Turn on locally for design work and screenshots of a busy marketplace.
export const SHOW_SAMPLES = false;

// Flight-school pages, school dashboards and instructor affiliations are kept on the
// phone only (not saved to the server yet), so they're hidden until that's built.
export const SCHOOLS_ENABLED = false;

// Apple's App Review account. Signed in with it, the app adds the sample listings
// (each marked "Sample"; booking them is simulated and charges nothing) so a reviewer
// can try the flows before real instructors and planes are listed. Nobody else sees them.
export const REVIEW_EMAIL = 'appreview@positiverateflying.com';
export const isSampleViewer = (email) => SHOW_SAMPLES || String(email || '').trim().toLowerCase() === REVIEW_EMAIL;
