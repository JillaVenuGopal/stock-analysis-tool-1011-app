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
    color: theme.palette.text.primary,
    transition: "background-color 0.3s, color 0.3s",
    "&:hover, &:focus-visible": {
      backgroundColor: "#0D19A3", // Dark blue background for better contrast
      color: "#FFFFFF", // White text for contrast
      outline: "2px solid #15DB95", // Visible focus outline
      outlineOffset: "2px",
    },
  },
  navlink: {
    textDecoration: "none",
    display: "block",
    marginBottom: theme.spacing(1),
  },
  container: {
    padding: theme.spacing(3),
  },
  loaderWrapper: {
    display: "flex",
    justifyContent: "center",
    paddingTop: theme.spacing(4),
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

    this.setState({ loading: true });
    axios
      .get("/api/previousdaystockdetails")
      .then((s) => {
        if (s.status === 200) {
          let companyStockDetails = s.data;
          companyStockDetails.sort((a, b) => {
            return b["Revenue"] - a["Revenue"]; // Descending order for top revenue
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
          this.setState({ topCompaniesRevenue: [], loading: false });
        }
      })
      .catch((e) => {
        console.error(e);
        this.setState({ topCompaniesRevenue: [], loading: false });
      });
  };

  render() {
    const { classes } = this.props;
    return (
      <main className={classes.container} aria-label="Top Companies Revenue List">
        {this.state.loading ? (
          <div className={classes.loaderWrapper} role="alert" aria-live="assertive" aria-busy="true" aria-label="Loading top companies revenue">
            <Loader
              type="ThreeDots"
              color="#0D19A3"
              height={80}
              width={80}
              aria-hidden="true"
            />
          </div>
        ) : (
          <section>
            <Typography component="h2" variant="h4" tabIndex="-1">
              Top {this.state.num} Companies Revenue wise
            </Typography>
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
                      <Paper
                        elevation={0}
                        className={classes.paper}
                        component="div"
                        tabIndex={-1}
                      >
                        <Typography component="h3" variant="h6">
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
