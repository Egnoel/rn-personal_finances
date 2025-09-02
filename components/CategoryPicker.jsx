import { Picker } from '@react-native-picker/picker';
import { StyleSheet, Text, View } from 'react-native';
import { categories } from '../constants/categories';
import { colors } from '../constants/colors';
import { globalStyles } from '../styles/globalStyles';

export default function CategoryPicker({ form, setForm }) {
  return (
    <View>
      <Text style={globalStyles.inputLabel}>Category</Text>
      <View style={styles.picker}>
        <Picker
          selectedValue={form.category}
          onValueChange={(itemValue) =>
            setForm({ ...form, category: itemValue })
          }
        >
          {Object.entries(categories).map(([key, value]) => (
            <Picker.Item
              key={key}
              label={value.displayName}
              value={value.name}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  picker: {
    display: 'flex',
    justifyContent: 'center',
    height: 55,
    borderColor: colors.secondaryText,
    borderWidth: 1,
    borderRadius: 8,
    flexGrow: 1,
  },
});
