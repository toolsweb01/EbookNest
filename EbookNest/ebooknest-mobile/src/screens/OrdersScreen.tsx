import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput
} from 'react-native'
import { Card, Title, Paragraph, Badge } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

interface Order {
  id: string
  customerName: string
  bookTitle: string
  amount: number
  status: 'completed' | 'processing' | 'failed'
  date: string
  paymentMethod: string
}

const OrdersScreen = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const orders: Order[] = [
    {
      id: 'ORD-001',
      customerName: 'Sarah Mitchell',
      bookTitle: 'Advanced Business Strategy',
      amount: 24.99,
      status: 'completed',
      date: '2024-03-15',
      paymentMethod: 'USDT'
    },
    {
      id: 'ORD-002',
      customerName: 'Marcus Chen',
      bookTitle: 'Nursing Fundamentals',
      amount: 19.99,
      status: 'completed',
      date: '2024-03-15',
      paymentMethod: 'USDT'
    },
    {
      id: 'ORD-003',
      customerName: 'Emily Rodriguez',
      bookTitle: 'Data Science with Python',
      amount: 29.99,
      status: 'processing',
      date: '2024-03-14',
      paymentMethod: 'USDT'
    },
    {
      id: 'ORD-004',
      customerName: 'David Thompson',
      bookTitle: 'Psychology & Human Behavior',
      amount: 22.99,
      status: 'failed',
      date: '2024-03-14',
      paymentMethod: 'USDT'
    },
    {
      id: 'ORD-005',
      customerName: 'Jessica Park',
      bookTitle: 'Organic Chemistry',
      amount: 27.99,
      status: 'completed',
      date: '2024-03-13',
      paymentMethod: 'USDT'
    },
    {
      id: 'ORD-006',
      customerName: 'Alex Johnson',
      bookTitle: 'Financial Accounting',
      amount: 23.99,
      status: 'processing',
      date: '2024-03-13',
      paymentMethod: 'USDT'
    }
  ]

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#4CAF50'
      case 'processing':
        return '#FF9800'
      case 'failed':
        return '#F44336'
      default:
        return '#757575'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'check-circle'
      case 'processing':
        return 'clock-outline'
      case 'failed':
        return 'close-circle'
      default:
        return 'help-circle'
    }
  }

  const OrderCard = ({ order }: { order: Order }) => (
    <Card style={styles.orderCard}>
      <Card.Content>
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <Title style={styles.orderId}>{order.id}</Title>
            <Badge 
              style={[
                styles.statusBadge, 
                { backgroundColor: getStatusColor(order.status) + '20' }
              ]}
            >
              <Icon 
                name={getStatusIcon(order.status)} 
                size={16} 
                color={getStatusColor(order.status)} 
              />
              <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Text>
            </Badge>
          </View>
          <View style={styles.amountContainer}>
            <Text style={styles.amount}>₮{order.amount}</Text>
            <Text style={styles.paymentMethod}>{order.paymentMethod}</Text>
          </View>
        </View>

        <View style={styles.customerInfo}>
          <Icon name="account" size={16} color="#666" />
          <Text style={styles.customerName}>{order.customerName}</Text>
        </View>

        <View style={styles.bookInfo}>
          <Icon name="book" size={16} color="#666" />
          <Text style={styles.bookTitle}>{order.bookTitle}</Text>
        </View>

        <View style={styles.orderFooter}>
          <View style={styles.dateContainer}>
            <Icon name="calendar" size={14} color="#666" />
            <Text style={styles.date}>{order.date}</Text>
          </View>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View Details</Text>
          </TouchableOpacity>
        </View>
      </Card.Content>
    </Card>
  )

  const StatusFilter = () => {
    const statuses = [
      { key: 'all', label: 'All' },
      { key: 'completed', label: 'Completed' },
      { key: 'processing', label: 'Processing' },
      { key: 'failed', label: 'Failed' }
    ]

    return (
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        {statuses.map(status => (
          <TouchableOpacity
            key={status.key}
            style={[
              styles.filterButton,
              selectedStatus === status.key && styles.filterButtonActive
            ]}
            onPress={() => setSelectedStatus(status.key)}
          >
            <Text style={[
              styles.filterText,
              selectedStatus === status.key && styles.filterTextActive
            ]}>
              {status.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    )
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Orders</Text>
        <Text style={styles.headerSubtitle}>
          {filteredOrders.length} orders found
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search orders..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Status Filter */}
      <StatusFilter />

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        renderItem={({ item }) => <OrderCard order={item} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 15,
    elevation: 2
  },
  searchIcon: {
    marginRight: 10
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 10
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    elevation: 2
  },
  filterButtonActive: {
    backgroundColor: '#004AAD'
  },
  filterText: {
    fontSize: 14,
    color: '#666666'
  },
  filterTextActive: {
    color: '#ffffff'
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20
  },
  orderCard: {
    marginVertical: 8,
    borderRadius: 12,
    elevation: 3
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  },
  orderInfo: {
    flex: 1
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4
  },
  amountContainer: {
    alignItems: 'flex-end'
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  paymentMethod: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  customerName: {
    fontSize: 14,
    color: '#333333',
    marginLeft: 8
  },
  bookInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  bookTitle: {
    fontSize: 14,
    color: '#333333',
    marginLeft: 8,
    flex: 1
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  date: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4
  },
  viewButton: {
    backgroundColor: '#004AAD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6
  },
  viewButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold'
  }
})

export default OrdersScreen