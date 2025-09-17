import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  primary: 'rgb(0,75,254)',
  onPrimary: 'rgb(255, 255, 255)',
  primaryContainer: 'rgb(68,68,68)',
  onPrimaryContainer: 'rgb(156,156,156)',
  secondary: 'rgb(233, 110, 110)',
  onSecondary: 'rgb(255, 255, 255)',
  secondaryContainer: 'rgb(224, 225, 249)',
  onSecondaryContainer: 'rgb(117,117,117)',
  tertiary: 'rgb(255, 87, 144)',
  onTertiary: 'rgba(233,233,233,0.9)',
  tertiaryContainer: 'rgb(241, 174, 174)',
  onTertiaryContainer: 'rgb(45, 18, 39)',
  error: 'rgb(255,0,0)',
  onError: 'rgb(253, 240, 243)',
  errorContainer: 'rgb(255, 251, 252)',
  onErrorContainer: 'rgb(236, 166, 27)',
  background: 'rgb(255, 251, 255)',
  onBackground: 'rgb(27, 27, 31)',
  surface: 'rgb(221, 221, 221)',
  onSurface: 'rgb(77,76,76)',
  surfaceVariant: 'rgb(210, 210, 210)',
  onSurfaceVariant: 'rgb(70, 70, 79)',
  outline: 'rgb(8, 197, 20)',
  outlineVariant: 'rgb(192, 192, 192)',
  shadow: 'rgb(0, 0, 0)',
  scrim: 'rgb(246, 140, 181)',
  inverseSurface: 'rgb(48, 48, 52)',
  inverseOnSurface: 'rgb(243, 243, 243)',
  inversePrimary: 'rgb(187, 195, 255)',
  elevation: {
    level0: 'transparent',
    level1: 'rgb(246, 243, 251)',
    level2: 'rgb(170, 195, 255)',
    level3: 'rgb(241, 244, 254)',
    level4: 'rgb(231, 232, 235)',
    level5: 'rgb(229, 228, 245)',
  },
  surfaceDisabled: 'rgba(27, 27, 31, 0.12)',
  onSurfaceDisabled: 'rgba(27, 27, 31, 0.38)',
  backdrop: 'rgba(0, 0, 0, 0.8)',
};

export const SIZES = {
  //app Dimension
  width,
  height,
};

const appTheme = { COLORS, SIZES };

export default appTheme;
