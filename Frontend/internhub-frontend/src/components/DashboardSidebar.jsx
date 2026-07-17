import "../css/Sidebar.css";
import {
  House,
  Briefcase,
  BookmarkHeart,
  Person,
  Bell,
  Gear,
  BoxArrowRight
} from "react-bootstrap-icons";

function DashboardSidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        <h2>InternHub</h2>
      </div>

      <ul>

        <li className="active">
          <House /> Dashboard
        </li>

        <li>
          <Briefcase /> Applied Internships
        </li>

        <li>
          <BookmarkHeart /> Saved Internships
        </li>

        <li>
          <Person /> My Profile
        </li>

        <li>
          <Bell /> Notifications
        </li>

        <li>
          <Gear /> Settings
        </li>

        <li className="logout">
          <BoxArrowRight /> Logout
        </li>

      </ul>

    </div>
  );
}

export default DashboardSidebar;