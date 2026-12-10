import { createClient } from "@supabase/supabase-js";
import { useState, useEffect } from "react";
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export const CATEGORIES = ["Technology","Academics","Arts & Design","Music","Languages","Fitness","Others"];
export const LEVELS = ["Beginner","Intermediate","Advanced"];
export const useUser = () => {
  const [user, setUser] = useState(undefined);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: s } = supabase.auth.onAuthStateChange((_e, sess) => setUser(sess?.user ?? null));
    return () => s.subscription.unsubscribe();
  }, []);
  return user;
};
export const CAT_STYLE = { "Technology": "bg-blue-100 text-blue-700", "Academics": "bg-indigo-100 text-indigo-700", "Arts & Design": "bg-pink-100 text-pink-700", "Music": "bg-purple-100 text-purple-700", "Languages": "bg-teal-100 text-teal-700", "Fitness": "bg-green-100 text-green-700", "Others": "bg-slate-100 text-slate-700" };
export const friendly = (m = "") => {
  if (/invalid login/i.test(m)) return "The email or password is incorrect. Check them and try again.";
  if (/already registered/i.test(m)) return "This email already has an account. Try logging in instead.";
  if (/at least 6/i.test(m)) return "Your password needs at least 6 characters.";
  if (/not confirmed/i.test(m)) return "Please confirm your email first. Check your inbox for the link.";
  if (/valid email|invalid format/i.test(m)) return "Enter a valid email address, for example name@dnsc.edu.ph.";
  if (/row-level security|permission/i.test(m)) return "You are not allowed to do that. Log in and try again.";
  return m || "Something went wrong. Please try again.";
};
