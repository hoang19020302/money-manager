import MenuBar from './MenuBar';
import SideBar from './SideBar';

const Dashboard = ({ activeMenu, children }) => {
    return (
        <div className="flex flex-col min-h-screen dark">
            <MenuBar activeMenu={activeMenu} />
            <div className="flex min-h-[calc(100vh-61px)]">
                <div className="max-[1080px]:hidden">
                    <SideBar activeMenu={activeMenu} />
                </div>
                <div className="grow mx-5">{children}</div>
            </div>
        </div>
    );
};

export default Dashboard;
