import {
  Modal,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {Colors} from '../../theme/Variable';

const CustomModal = ({isShowModal, title, children, onClose}) => {
  return (
    <Modal
      visible={isShowModal}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={e => e.stopPropagation}>
            <View style={styles.dialog}>
              <Text style={styles.modalTitle}>{title}</Text>
              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 18,
  },
  dialog: {
    backgroundColor: Colors.deepPurple,
    borderRadius: 8,
    display: 'flex',
    width: '95%',
    height: '40%',
    paddingHorizontal: 15,
  },
});

export default CustomModal;
