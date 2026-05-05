import { Paper, Typography, withStyles } from "@material-ui/core";
import axios from "axios";
import React from "react";
import { NavLink } from "react-router-dom";
import Loader from "react-loader-spinner";
import moment from "moment";

const styles = (theme) => ({
  paper: {
    display: "flex",
    padding: "15px",
    justifyContent: "center",
    backgroundColor: "inherit",
    "&:hover": {
      backgroundColor: "#0D19A3", // Changed to dark blue for better contrast
      color: "#FFFFFF", // White text for sufficient contrast
    },
    // Added focus-visible style for keyboard users
    "&:focus-visible": {
      outline: `3px solid ${theme.palette.primary.main}`,
      outlineOffset: "2px",
    },
  },
  navlink: {
    textDecoration: "none",
    color: "inherit",
    display: "block",
    // Added focus-visible style for NavLink
    "&:focus-visible": {
      outline: `3px solid ${theme.palette.primary.main}`,
      outlineOffset: "2px",
    },
  },
});

class Top extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      num: JSON.parse(localStorage.getItem("num")) || "",
      type: JSON.parse(localStorage.getItem("type")) || "",
      topCompanies: JSON.parse(localStorage.getItem("topCompanies")) || [],
    };
  }

  componentDidMount = () => {
    console.log("Top");
    const { match } = this.props;
    const { num, type } = match.params;
    const prevnum = JSON.parse(localStorage.getItem("num"));
    const prevtype = JSON.parse(localStorage.getItem("type"));
    const topCompanies = JSON.parse(localStorage.getItem("topCompanies"));
    const curdate = moment().format("DD-MM-YYYY");
    const prevdate =
      localStorage.getItem("date") == null
        ? curdate
        : localStorage.getItem("date");
    if (
      prevtype === type &&
      prevnum === num &&
      topCompanies != null &&
      prevdate == curdate
    ) {
      return;
    }

    this.setState({ num: num, type: type, loading: true }, () => {
      localStorage.setItem("num", JSON.stringify(this.state.num));
      localStorage.setItem("type", JSON.stringify(this.state.type));
    });
    axios
      .get("/api/top?type=" + type + "&" + "num=" + num)
      .then((s) => {
        if (s.status === 200) {
          let topCompanies = s.data;
          this.setState({ topCompanies: topCompanies, loading: false }, () => {
            localStorage.setItem(
              "topCompanies",
              JSON.stringify(this.state.topCompanies)
            );
          });
        } else {
          this.setState({ topCompanies: [], loading: false }, () => {});
        }
      })
      .catch((e) => {
        console.log(e);
        this.setState({ topCompanies: [], loading: false }, () => {});
      });
  };

  render() {
    const { classes } = this.props;
    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px",
          }}
        >
          {this.state.loading ? (
            <div role="status" aria-live="polite" aria-busy="true" style={{ display: 'flex', justifyContent: 'center' }}>
              <Loader
                type="ThreeDots"
                color="#0D19A3"
                height={80}
                width={80}
                aria-label="Loading top companies"
              />
            </div>
          ) : (
            <div style={{ backgroundColor: "inherit" }}>
              <Paper elevation={0} className={classes.paper} tabIndex={-1} aria-label={`Top ${this.state.num} companies for ${this.state.type === "buy" ? "Investing" : "Trading"}`}>
                <Typography component="h2" variant="h4">
                  Top {this.state.num} Companies for {this.state.type === "buy" ? "Investing" : "Trading"}
                </Typography>
              </Paper>
              <nav aria-label={`List of top ${this.state.num} companies for ${this.state.type === "buy" ? "Investing" : "Trading"}`}>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {this.state.topCompanies.map((company) => {
                    return (
                      <li key={company.toString()}>
                        <NavLink
                          className={classes.navlink}
                          to={{
                            pathname: "/companydetails/" + company,
                          }}
                          aria-label={`View details for ${company}`}
                        >
                          <Paper elevation={0} className={classes.paper} tabIndex={-1}>
                            <Typography component="h3" variant="h5">
                              {company}
                            </Typography>
                          </Paper>
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Top);
