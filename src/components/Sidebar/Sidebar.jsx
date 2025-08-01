import { useContext, useState } from "react";
import "./Sidebar.css";
import { context } from "../../context/Context";

const Sidebar = () => {
    const [extended, setExtended] = useState(false);
    const { onSend, previousPrompts, setRecentPrompt, newChat } = useContext(context);

    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt);
        await onSend(prompt);
    }

    return (
        <>
            <div className="sidebar">
                <div className="top">
                    <i onClick={() => setExtended(prev => !prev)} className="fa-solid fa-bars menu"></i>
                    <div onClick={() => newChat()} className="new-chat">
                        <i className="fa-solid fa-plus"></i>
                        {extended ? <p>New Chat</p> : null}
                    </div>
                    {extended && (
                        <div className="recent">
                            <p className="recent-title">Recent</p>
                            {previousPrompts.map((item, index) => (
                                <div className="recent-entry" onClick={() => loadPrompt(item)} key={index}>
                                    <i className="fa-regular fa-message"></i>
                                    <p>{item.slice(0, 18)}...</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="bottom">
                    <div className="bottom-item recent-entry">
                        <i className="fa-solid fa-question"></i>
                        {extended ? <p>Help</p> : null}
                    </div>
                    <div className="bottom-item recent-entry">
                        <i className="fa-solid fa-clock-rotate-left"></i>
                        {extended ? <p>Activity</p> : null}
                    </div>
                    <div className="bottom-item recent-entry">
                        <i className="fa-solid fa-gear"></i>
                        {extended ? <p>Settings</p> : null}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
