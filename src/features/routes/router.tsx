import { createBrowserRouter } from "react-router";
import SignIn from "../signIn/sign-in";
import ProtectedRoute from "./ProtectedRoute";
import Words from "../words/Words";
import WordDetails from "../words/WordDetails";
import WordListCategories from "../word-list-categories/WordListCategories";
import WordLists from "../word-lists/WordLists";
import WordListDetails from "../word-lists/WordListDetails";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <SignIn />
    },
    {
        path: "/words",
        element: (
            <ProtectedRoute>
                <Words />
            </ProtectedRoute>
        )
    },
    {
        path: "/words/:id",
        element: (
            <ProtectedRoute>
                <WordDetails />
            </ProtectedRoute>
        )
    },
    {
        path: "/word-list-categories",
        element: (
            <ProtectedRoute>
                <WordListCategories />
            </ProtectedRoute>
        )
    },
    {
        path: "/word-list-categories/:categoryId/word-lists",
        element: (
            <ProtectedRoute>
                <WordLists />
            </ProtectedRoute>
        )
    },
    {
        path: "/word-lists/:listId",
        element: (
            <ProtectedRoute>
                <WordListDetails />
            </ProtectedRoute>
        )
    }
]);