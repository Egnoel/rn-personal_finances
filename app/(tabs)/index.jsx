import { useContext } from 'react';
import { FlatList, Text, View } from 'react-native';
import TransactionItem from '../../components/TransactionItem';
import { MoneyContext } from '../../contexts/GlobalState';
import { globalStyles } from '../../styles/globalStyles';

const Transactions = () => {
  const [transactions] = useContext(MoneyContext);
  return (
    <View style={globalStyles.screenContainer}>
      <FlatList
        data={transactions}
        renderItem={({ item }) => <TransactionItem key={item.id} {...item} />}
        keyExtractor={(item) => item.id}
        style={globalStyles.content}
        ListEmptyComponent={
          <Text style={globalStyles.secondaryText}>No transactions found</Text>
        }
      />
    </View>
  );
};

export default Transactions;
