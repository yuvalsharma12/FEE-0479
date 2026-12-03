import { create } from "zustand";
import { toast } from "react-toastify";
import { supabase } from "./supabaseClient";

// export const useStudentStore = create((set) => ({
//     students: [],

//     user: null,

//     signUp: async (email, password) => {

//     }
//     getRecords: async () => {
//         try{
//             const { data, error} = await supabase
//             .from("students")
//             .select("*")
//             .order("id", { ascending: true});

//             if(error) throw error;
//             set ({ students: data});
//         } catch(err) {
//             toast.error(err.message || "Action failed...");
//         }
//     },

//     //

//     deleteRecord: async (id) => {
//         try{
//             const { error } = await supabase.from("students").delete().eq("id",id);
//             if(error) throw error;

//             set((store) => ({
//                 students: store.students.filter((student) => student.id !== id),
//             }));
//             toast.success("Student removed successfully!");
//         }
//         catch (err) {
//             toast.error(err.message || "Action failed..");
//         }
//     },
// }));

export const useStudentStore = create((set) => ({
    students: [],

    user: null,

    signUp: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signUp({ email, password });
            if (error) throw error;
            set({ user: data.user });
            toast.success("Account created! Check your email if confirmation is enabled")

        } catch (error) {
            toast.error(error.massage || "Sign up failed...");
        }
    },
    SignIn: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            if (error) throw error;
            set({ user: data.user });
            toast.success("Signed in successfully!");
        } catch (err) {
            toast.error(err.message || "Sign in failed...");
        }
    },
    signOut: async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            set({ user: null, students: [] });
            toast.success("Signed out!");
        } catch (err) {
            toast.error(err.message || "Sign out failed");
        }
    },

    getRecords: async () => {
        try {
            const { data, error } = await supabase
                .from("students")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;
            set({ students: data });
        } catch (err) {
            toast.error(err.message || "Action failed...");
        }
    },

    

    deleteRecord: async (id) => {
        try {
            const { error } = await supabase.from("students").delete().eq("id", id);
            if (error) throw error;

            set((store) => ({
                students: store.students.filter((student) => student.id !== id),
            }));
            toast.success("Student removed successfully!");
        }
        catch (err) {
            toast.error(err.message || "Action failed..");
        }
    },

}));