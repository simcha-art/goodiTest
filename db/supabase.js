import { createClient } from "@supabase/supabase-js";
import env from "dotenv/config"

const {SUPABASE_SECRET_KEY, SUPABASE_URL} = process.env

const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY)

const budgets = supabase.from("budgets")

const transactions = supabase.from("transactions")

export {budgets, transactions}