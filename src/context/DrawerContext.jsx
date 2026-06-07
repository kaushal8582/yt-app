import React, { createContext, useContext, useRef, useState, useCallback } from 'react';
import {
  View,
  Modal,
  Animated,
  ScrollView,
  StyleSheet,
  Pressable,
} from 'react-native';
import DrawerMenu from '../components/DrawerContent';

const DRAWER_WIDTH = 280;
const DrawerContext = createContext({
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function useDrawer() {
  return useContext(DrawerContext);
}

export function DrawerProvider({ children, navigationRef }) {
  const [visible, setVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  const openDrawer = useCallback(() => {
    setVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  const closeDrawer = useCallback(() => {
    Animated.timing(slideAnim, {
      toValue: -DRAWER_WIDTH,
      duration: 200,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setVisible(false);
    });
  }, [slideAnim]);

  const navigateTo = useCallback(
    (screen, params) => {
      closeDrawer();
      setTimeout(() => {
        navigationRef.current?.navigate(screen, params);
      }, 220);
    },
    [closeDrawer, navigationRef],
  );

  return (
    <DrawerContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}
      <Modal visible={visible} transparent animationType="none" onRequestClose={closeDrawer}>
        <View style={styles.modalRoot}>
          <Pressable style={styles.backdrop} onPress={closeDrawer} />
          <Animated.View
            style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
            <ScrollView contentContainerStyle={styles.drawerScroll}>
              <DrawerMenu onNavigate={navigateTo} onClose={closeDrawer} />
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>
    </DrawerContext.Provider>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  drawerScroll: {
    paddingTop: 20,
    paddingBottom: 32,
  },
});
