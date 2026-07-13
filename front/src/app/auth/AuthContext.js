//Il écoute tous les événements du jwtService et met à jour l'état global de l’authentification.
import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import FuseSplashScreen from '@fuse/core/FuseSplashScreen';
import { showMessage } from 'app/store/fuse/messageSlice';
import { logoutUser, setUser } from 'app/store/userSlice';
import jwtService from './services/jwtService';
//// Contexte pour partager l'état d'authentification dans toute l'application
const AuthContext = React.createContext();
function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(undefined);
//on attend la vérification du token (écran de chargement)  
const [waitAuthCheck, setWaitAuthCheck] = useState(true);
  const dispatch = useDispatch();
  useEffect(() => {
    // Écouteur pour l'auto-login
//// Essayer de se connecter automatiquement avec le token enregistré
    jwtService.on('onAutoLogin', () => {
      dispatch(showMessage({ message: 'Signing in with JWT' }));
      jwtService
        .signInWithToken()
        .then((user) => {
          success(user, 'Signed in with JWT');
        })
        .catch((error) => {
          pass(error.message);
        });
    });
    // Écouteur pour la connexion manuelle
    jwtService.on('onLogin', (user) => {
      success(user, 'Signed in');
    });
    // Écouteur pour la déconnexion
    jwtService.on('onLogout', () => {
      pass('Signed out');
      dispatch(logoutUser());
    });
    // Écouteur pour l'auto-déconnexion
    jwtService.on('onAutoLogout', (message) => {
      pass(message);
      dispatch(logoutUser());
    });
    // Écouteur pour l'absence de token
    jwtService.on('onNoAccessToken', () => {
      pass();
//Aucun token → l’utilisateur n’est pas connecté.
    });
    // Initialisation du service JWT
    jwtService.init();
    // success() → quand la connexion réussit
    function success(user, message) {
      if (message) {
        dispatch(showMessage({ message }));
      }
      Promise.all([dispatch(setUser(user))]).then(() => {
        setWaitAuthCheck(false);
        setIsAuthenticated(true); // l'utilisateur est connecté
      });
    }
    // pass() → quand la connexion échoue
    function pass(message) {
      if (message) {
        dispatch(showMessage({ message }));
      }
      setWaitAuthCheck(false);
      setIsAuthenticated(false);
    }
  }, [dispatch]);
//Affichage conditionnel de l'app
  return waitAuthCheck ? (
    <FuseSplashScreen />
  ) : (
    <AuthContext.Provider value={{ isAuthenticated }}>{children}</AuthContext.Provider>
  );
}
function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
}
export { AuthProvider, useAuth };