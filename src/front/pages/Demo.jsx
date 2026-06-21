import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Demo = () => {
    const { store, dispatch } = useGlobalReducer();

    return (
        <div className="container">
            <ul className="list-group">
                {store && store.todos?.map((item) => {
                    return (
                        <li
                            key={item.id}
                            className="list-group-item d-flex justify-content-between"
                            style={{ background: item.background }}
                        >
                            <Link to={"/single/" + item.id}>
                                <span>{item.title}</span>
                            </Link>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => dispatch({ type: "remove_todo", payload: item.id })}
                            >
                                <i className="fas fa-trash"></i>
                            </button>
                        </li>
                    );
                })}
            </ul>
            <br />
            <Link to="/">
                <button className="btn btn-primary">Back home</button>
            </Link>
        </div>
    );
};
