import { useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Single = () => {
    const { store } = useGlobalReducer();
    const params = useParams();

    const todo = store.todos?.find((item) => item.id === parseInt(params.id));

    return (
        <div className="jumbotron text-center">
            <h1 className="display-4">
                {todo ? todo.title : "Item not found"}
            </h1>
            <hr className="my-4" />
            <p>Item ID: {params.id}</p>
            <Link to="/">
                <span className="btn btn-primary btn-lg" role="button">
                    Back home
                </span>
            </Link>
        </div>
    );
};
