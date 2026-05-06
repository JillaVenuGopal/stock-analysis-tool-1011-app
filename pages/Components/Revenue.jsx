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
      backgroundColor: "#0D19A3", // Changed for better contrast
      color: "#FFFFFF", // Changed for better contrast
    },
    "&:focus-visible": {
      outline: `3px solid ${theme.palette.primary.main}`,
      outlineOffset: "2px",
    },
  },
  navlink: {
    textDecoration: "none",
    display: "block",
  },
  loaderWrapper: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "25px",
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
      <main>
        <section aria-labelledby="top-companies-revenue-title" style={{ padding: "25px" }}>
          {this.state.loading ? (
            <div className={classes.loaderWrapper} role="status" aria-live="polite" aria-busy="true">
              <Loader
                type="ThreeDots"
                color="#0D19A3"
                height={80}
                width={80}
                aria-label="Loading top companies revenue data"
              />
            </div>
          ) : (
            <>
              <Paper elevation={0} className={classes.paper} tabIndex={-1} role="heading" aria-level={2} id="top-companies-revenue-title">
                <Typography component="h2" variant="h4">
                  Top {this.state.num} Companies Revenue wise
                </Typography>
              </Paper>
              <nav aria-label="List of top companies by revenue">
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {this.state.topCompaniesRevenue.map((company) => {
                    return (
                      <li key={company.toString()}>
                        <NavLink
                          className={classes.navlink}
                          to={{
                            pathname: "/companydetails/" + company,
                          }}
                          aria-label={`View details for ${company}`}
                          tabIndex={0}
                        >
                          <Paper elevation={0} className={classes.paper} tabIndex={-1}>
                            <Typography component="h3" variant="h6">
                              {company}
                            </Typography>
                          </Paper>
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </>
          )}
        </section>
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Revenue);
