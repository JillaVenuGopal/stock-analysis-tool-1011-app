import { Paper, Typography, withStyles } from "@material-ui/core";
import React from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import Loader from "react-loader-spinner";
import moment from "moment";

const styles = (theme) => ({
  paper: {
    display: "flex",
    padding: "15px",
    justifyContent: "center",
    backgroundColor: "inherit",
    "&:hover": {
      backgroundColor: "#15DB95",
      color: "#0D19A3",
    },
    // Added outline for focus visible
    "&:focus-visible": {
      outline: "3px solid #0D19A3",
      outlineOffset: "2px",
    },
  },
  navlink: {
    textDecoration: "none",
    color: "inherit",
    display: "block",
    // Ensure focus styles for keyboard users
    "&:focus-visible": {
      outline: "3px solid #0D19A3",
      outlineOffset: "2px",
    },
  },
});

class Revenue extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      topCompaniesRevenue:
        JSON.parse(localStorage.getItem("topCompaniesRevenue")) || [],
      num: JSON.parse(localStorage.getItem("num")) || 30,
      loading: false,
    };
  }

  componentDidMount = () => {
    console.log("Revenue");
    const num = JSON.parse(localStorage.getItem("num"));
    const topCompaniesRevenue = JSON.parse(
      localStorage.getItem("topCompaniesRevenue")
    );
    const curdate = moment().format("DD-MM-YYYY");
    const prevdate =
      localStorage.getItem("date") == null
        ? curdate
        : localStorage.getItem("date");

    if (
      topCompaniesRevenue != null &&
      topCompaniesRevenue.length !== 0 &&
      prevdate == curdate
    ) {
      return;
    }

    this.setState({ loading: true }, () => {});
    axios
      .get("/api/previousdaystockdetails")
      .then((s) => {
        if (s.status === 200) {
          let companyStockDetails = s.data;
          companyStockDetails.sort((a, b) => {
            return a["Revenue"] - b["Revenue"];
          });
          companyStockDetails = companyStockDetails.slice(0, this.state.num);
          let topCompaniesRevenue = [];
          for (let index = 0; index < companyStockDetails.length; index++) {
            const element = companyStockDetails[index];
            topCompaniesRevenue.push(element["Company"]);
          }
          this.setState(
            { topCompaniesRevenue: topCompaniesRevenue, loading: false },
            () => {
              localStorage.setItem(
                "topCompaniesRevenue",
                JSON.stringify(this.state.topCompaniesRevenue)
              );
            }
          );
        } else {
          this.setState({ topCompaniesRevenue: [], loading: false }, () => {});
        }
      })
      .catch((e) => {
        console.log(e);
        this.setState({ topCompaniesRevenue: [], loading: false }, () => {});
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
          aria-live="polite"
          aria-busy={this.state.loading}
        >
          {this.state.loading ? (
            <div role="status" aria-live="polite" aria-label="Loading data">
              <Loader
                type="ThreeDots"
                color="#0D19A3"
                height={80}
                width={80}
                aria-hidden="true"
              />
            </div>
          ) : (
            <section aria-label={`Top ${this.state.num} Companies Revenue wise`}>
              <Paper elevation={0} className={classes.paper} tabIndex={-1} role="heading" aria-level={2}>
                <Typography component="h2" variant="h4">
                  Top {this.state.num} Companies Revenue wise
                </Typography>
              </Paper>
              <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                {this.state.topCompaniesRevenue.map((company) => {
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
            </section>
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Revenue);
