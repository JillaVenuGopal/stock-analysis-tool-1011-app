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
    "&:hover, &:focus-visible": {
      backgroundColor: "#15DB95",
      color: "#0D19A3",
      outline: "3px solid #0D19A3",
      outlineOffset: "2px",
    },
  },
  navlink: {
    textDecoration: "none",
    display: "block",
  },
  loaderContainer: {
    paddingLeft: "50%",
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
      <main aria-label="Top Companies Revenue List" style={{ padding: "25px" }}>
        {this.state.loading ? (
          <div role="status" aria-live="polite" className={classes.loaderContainer}>
            <Loader
              type="ThreeDots"
              color="#0D19A3"
              height={80}
              width={80}
              aria-label="Loading top companies revenue data"
            />
          </div>
        ) : (
          <section>
            <Paper elevation={0} className={classes.paper} tabIndex={-1} aria-level={1} role="heading">
              <Typography variant="h4" component="h1">
                Top {this.state.num} Companies Revenue wise
              </Typography>
            </Paper>
            <ul aria-label="List of top companies by revenue">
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
                      <Paper elevation={0} className={classes.paper} tabIndex={0}>
                        <Typography variant="h6" component="span">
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
