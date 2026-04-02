import React from "react";
import UseFetch from "./UseFetch";

const FetchData = () => {
    const { data, loading, error } = UseFetch(
        "https://api.escuelajs.co/api/v1/products"
    );

    

    if (loading) {
        return <div className="center"><h2>Loading...</h2></div>;
    }

    if (error) {
        return <div className="center"><h2>Error: {error}</h2></div>;
    }

    return (
        <div className="container">
            <h1>Photos</h1>
            <div className="grid">
                {data &&
                    data.slice(0, 50).map((item) => {
                        const randomColor =
                            "#" +
                            Math.floor(Math.random() * 16777215).toString(16);

                        return (
                            <div key={item.id} className="card">
                                <div
                                    className="color-box"
                                    style={{ backgroundColor: randomColor }}
                                >
                                    600 x 600
                                </div>
                                <p>{item.title}</p>
                            </div>
                        );
                    })}
            </div>
        </div>
    );
};

export default FetchData;