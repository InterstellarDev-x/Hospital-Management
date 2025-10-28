import { Popover } from "antd";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaCalendarWeek } from "react-icons/fa";
import { Drawer, Button } from "antd";
import {
  FaHome,
  FaPhoneAlt,
  FaWrench,
  FaUserMd,
  FaAddressBook,
  FaBloggerB,
  FaSignInAlt,
} from "react-icons/fa";
import { getUserInfo } from "../../../service/auth.service";
import DashboardSidebarMenu from "../../UI/DashboardSidebarMenu";

const HeaderNav = ({ open, setOpen, isLoggedIn, data, avatar, content }) => {
  const payload = getUserInfo();

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <nav id="navbar" className="navbar order-last order-lg-0">
        <ul>
          {(payload?.role === "doctor" || payload?.role === "staff") && (
            <li>
              <NavLink
                to={"/dashboard"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                Dashboard
              </NavLink>
            </li>
          )}
          {payload?.role !== "doctor" && payload?.role !== "staff" && (
            <li>
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                Home
              </NavLink>
            </li>
          )}

          {payload?.role !== "doctor" && payload?.role !== "staff" && (
            <li>
              <NavLink
                to={"/about"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                About
              </NavLink>
            </li>
          )}
          {payload?.role !== "doctor" && payload?.role !== "staff" && (
            <li>
              <NavLink
                to={"/service"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                Service
              </NavLink>
            </li>
          )}
          <li>
            <NavLink
              to={"/doctors"}
              className={({ isActive }) =>
                isActive ? "nav-link scrollto active" : ""
              }
            >
              Doctor
            </NavLink>
          </li>
          {payload?.role === "staff" && (
            <li>
              <NavLink
                to={"/Staff"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                Staff
              </NavLink>
            </li>
          )}
          {payload?.role !== "doctor" && payload?.role !== "staff" && (
            <li>
              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                Contact
              </NavLink>
            </li>
          )}
          <li>
            <NavLink
              to={"/blog"}
              className={({ isActive }) =>
                isActive ? "nav-link scrollto active" : ""
              }
            >
              Blog
            </NavLink>
          </li>
          {payload?.role === "patient" && (
            <li>
              <NavLink
                to={"/track-appointment"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                TrackAppointment
              </NavLink>
            </li>
          )}
          {!isLoggedIn && (
            <li>
              <Link to={"/login"} className="nav-link scrollto">
                Login
              </Link>
            </li>
          )}
        </ul>
        <div>
          {isLoggedIn && (
            <Popover content={content}>
              <div className="profileImage">
                <img
                  src={data?.img ? data?.img : avatar}
                  alt=""
                  className="profileImage shadow img-fluid"
                />
              </div>
            </Popover>
          )}
        </div>

        <FaBars className="mobile-nav-toggle" onClick={showDrawer} />
      </nav>
      <Drawer
        placement={"left"}
        width={500}
        onClose={onClose}
        open={open}
        size={"default"}
        className="custom-drawer"
        extra={
          <Button type="primary" onClick={onClose}>
            {" "}
            Close
          </Button>
        }
      >
        <ul className="mobile-menu-nav">
          {/* sidebar menu for mobile screen ui */}
          {isLoggedIn && (
            <DashboardSidebarMenu isdashboard={false}></DashboardSidebarMenu>
          )}

          {payload?.role === "doctor" && (
            <li>
              <NavLink
                to={"/dashboard"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                <FaHome className="icon" />
                Dashboard
              </NavLink>
            </li>
          )}

          {payload?.role !== "doctor" && (
            <li>
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                <FaHome className="icon" />
                Home
              </NavLink>
            </li>
          )}

          {payload?.role !== "doctor" && (
            <li>
              <NavLink
                to={"/about"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                <FaAddressBook className="icon" />
                About
              </NavLink>
            </li>
          )}
          {payload?.role !== "doctor" && (
            <li>
              <NavLink
                to={"/service"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                <FaWrench className="icon" />
                Service
              </NavLink>
            </li>
          )}
          <li>
            <NavLink
              to={"/doctors"}
              className={({ isActive }) =>
                isActive ? "nav-link scrollto active" : ""
              }
            >
              <FaUserMd className="icon" />
              Doctors
            </NavLink>
          </li>
          {payload?.role !== "doctor" && (
            <li>
              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                <FaPhoneAlt className="icon" />
                Contact
              </NavLink>
            </li>
          )}
          <li>
            <NavLink
              to={"/blog"}
              className={({ isActive }) =>
                isActive ? "nav-link scrollto active" : ""
              }
            >
              <FaBloggerB className="icon" />
              Blog
            </NavLink>
          </li>
          {payload?.role === "patient" && (
            <li>
              <NavLink
                to={"/track-appointment"}
                className={({ isActive }) =>
                  isActive ? "nav-link scrollto active" : ""
                }
              >
                <FaCalendarWeek className="icon" />
                TrackAppointment
              </NavLink>
            </li>
          )}
          {!isLoggedIn && (
            <li>
              <Link to={"/login"} className="nav-link scrollto">
                <FaSignInAlt className="icon" />
                Login
              </Link>
            </li>
          )}
        </ul>
      </Drawer>
    </>
  );
};

export default HeaderNav;
