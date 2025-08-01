import { useContext } from "react"
import "./Main.css"
import { context } from "../../context/Context"

const Main = () => {


    const { onSend, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(context)



    return (
        <div className="main">
            <div className="nav">
                <p>Gemini</p>
                <i className="fa-regular fa-user"></i>
            </div>
            <div className="main-container">
                {!showResult ? <>
                    <div className="greet">
                        <p><span>Hello, John</span></p>
                        <p>How Can I Help You Today</p>
                    </div>
                    <div className="cards">
                        <div className="card">
                            <p>Suggest a beautiful places to see on an upcoming road trip</p>
                            <i className="fa-regular fa-compass"></i>
                        </div>
                        <div className="card">
                            <p>Briefly summarize this concept: urban planning</p>
                            <i className="fa-regular fa-lightbulb"></i>
                        </div>
                        <div className="card">
                            <p>Brainstorm team bonding activities for our work retreat</p>
                            <i className="fa-regular fa-message"></i>
                        </div>
                        <div className="card">
                            <p>Improve the readability of this code</p>
                            <i className="fa-solid fa-code"></i>
                        </div>
                    </div>
                </> : <div className="result">
                    <div className="result-title">
                        <i className="fa-regular fa-user"></i>
                        <p>{recentPrompt}</p>
                    </div>
                    <div className="result-data">
                    <i className="fa-brands fa-google"></i>
                    {loading ? <div className="loader">
                        <hr />
                        <hr />
                        <hr />
                    </div> : <p dangerouslySetInnerHTML={{ __html: resultData}}></p>}                        
                </div>
                    </div>}

            <div className="main-bottom">
                <div className="search-box">
                    <input type="text" onChange={(e) => setInput(e.target.value)} value={input} placeholder="Enter a prompt here" />
                    <div>
                        <i className="fa-brands fa-envira"></i>
                        <i className="fa-solid fa-microphone"></i>
                        {input ? <i onClick={() => onSend(input)} className="fa-solid fa-location-arrow"></i> : null}
                    </div>
                </div>
                <p className="bottom-info">
                    Gemini may display inaccurate info, including about people, so double-check before using.
                </p>
            </div>
        </div>
        </div >
    )
}

export default Main
