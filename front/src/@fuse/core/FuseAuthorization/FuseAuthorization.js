import FuseUtils from '@fuse/utils';
import AppContext from 'app/AppContext';
import { Component } from 'react';
import { matchRoutes } from 'react-router-dom';
import withRouter from '@fuse/core/withRouter';
import history from '@history';
import { connect } from 'react-redux'; // Ajout de connect
import { selectUser } from 'app/store/userSlice'; // Import du sélecteur Redux

import {
  getSessionRedirectUrl,
  setSessionRedirectUrl,
  resetSessionRedirectUrl,
} from '@fuse/core/FuseAuthorization/sessionRedirectUrl';

class FuseAuthorization extends Component {
  static contextType = AppContext;

  constructor(props, context) {
    super(props);
    const { routes } = context;
    this.state = {
      accessGranted: true,
      routes,
    };
  }

  componentDidMount() {
    if (!this.state.accessGranted) {
      this.redirectRoute();
    }
  }

  shouldComponentUpdate(nextProps, nextState) {
    return nextState.accessGranted !== this.state.accessGranted;
  }

  componentDidUpdate() {
    if (!this.state.accessGranted) {
      this.redirectRoute();
    }
  }

  static getDerivedStateFromProps(props, state) {
    const { location, userRole } = props; // Rôle passé via Redux
    const { pathname } = location;

    const matchedRoutes = matchRoutes(state.routes, pathname);
    const matched = matchedRoutes ? matchedRoutes[0] : false;

    console.log('User Role:', userRole); // Débogage
    console.log('Route Auth:', matched?.route.auth); // Débogage

    const userHasPermission = matched
      ? FuseUtils.hasPermission(matched.route.auth, userRole || [])
      : true;

    const ignoredPaths = ['/', '/callback', '/sign-in', '/sign-out', '/logout', '/404'];

    if (matched && !userHasPermission && !ignoredPaths.includes(pathname)) {
      setSessionRedirectUrl(pathname);
    }

    return {
      accessGranted: userHasPermission,
    };
  }

  redirectRoute() {
    const redirectUrl = getSessionRedirectUrl() || this.props.loginRedirectUrl || '/home';
    const { userRole } = this.props;

    const isGuest = !userRole || userRole.length === 0;

    if (isGuest) {
      setTimeout(() => history.push('/sign-in'), 0);
    } else {
    // si l’URL qu’on voulait est non autorisée -> aller vers /home
     setTimeout(() => history.push('/home'), 0);
     resetSessionRedirectUrl();
    }
  }

  render() {
    return this.state.accessGranted ? this.props.children : null;
  }
}

FuseAuthorization.contextType = AppContext;

const mapStateToProps = (state) => ({
  userRole: JSON.parse(localStorage.getItem('user'))?.user?.role
 || [], // Rôle normalisé depuis userSlice
});

export default withRouter(connect(mapStateToProps)(FuseAuthorization));