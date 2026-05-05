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
    color: "inherit",
    "&:hover": {
      backgroundColor: "#15DB95",
      color: "#000000", // Changed for better contrast
    },
    "&:focus-visible": {
      outline: `3px solid ${theme.palette.primary.main}`,
      outlineOffset: "2px",
    },
  },
  navlink: {
    textDecoration: "none",
    display: "block",
    width: "100%",
  },
  loadingContainer: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "25px",
  },
  container: {
    padding: "25px",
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
      prevdate === curdate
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
            return b["Revenue"] - a["Revenue"]; // Descending order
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
      <main className={classes.container} aria-label="Top companies revenue list">
        {this.state.loading ? (
          <div className={classes.loadingContainer} role="status" aria-live="polite" aria-busy="true">
            <Loader
              type="ThreeDots"
              color="#15DB95"
              height={80}
              width={80}
              aria-label="Loading top companies revenue data"
            />
          </div>
        ) : (
          <section>
            <h2>Top {this.state.num} Companies Revenue wise</h2>
            <ul aria-label="List of top companies by revenue">
              {this.state.topCompaniesRevenue.map((company) => {
                return (
                  <li key={company.toString()}>
                    <NavLink
                      className={classes.navlink}
                      to={{
                        pathname: "/companydetails/" + company,
                      }}
                      aria-label={`View details for company ${company}`}
                    >
                      <Paper elevation={0} className={classes.paper} tabIndex={-1}>
                        <Typography component="span" variant="h3">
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
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Revenue);
