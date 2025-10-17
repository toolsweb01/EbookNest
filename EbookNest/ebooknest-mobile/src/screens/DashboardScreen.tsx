import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl
} from 'react-native'
import { Card, Title, Paragraph } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import LinearGradient from 'react-native-linear-gradient'

interface DashboardStats {
  totalBooks: number
  totalOrders: number
  totalUsers: number
  totalRevenue: number
  todayOrders: number
  todayRevenue: number
}

const DashboardScreen = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalBooks: 1247,
    totalOrders: 3891,
    totalUsers: 15432,
    totalRevenue: 45678,
    todayOrders: 23,
    todayRevenue: 567.89
  })
  
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = () => {
    setRefreshing(true)
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false)
    }, 2000)
  }

  const StatCard = ({ 
    title, 
    value, 
    icon, 
    color, 
    change 
  }: { 
    title: string
    value: string
    icon: string
    color: string[]
    change?: string
  }) => (
    <Card style={styles.statCard}>
      <LinearGradient colors={color} style={styles.gradient}>
        <Card.Content>
          <View style={styles.statHeader}>
            <Icon name={icon} size={24} color="#fff" />
            {change && (
              <View style={styles.changeBadge}>
                <Text style={styles.changeText}>{change}</Text>
              </View>
            )}
          </View>
          <Title style={styles.statValue}>{value}</Title>
          <Paragraph style={styles.statTitle}>{title}</Paragraph>
        </Card.Content>
      </LinearGradient>
    </Card>
  )

  const QuickActionButton = ({ 
    title, 
    icon, 
    onPress 
  }: { 
    title: string
    icon: string
    onPress: () => void
  }) => (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
      <View style={styles.actionIcon}>
        <Icon name={icon} size={24} color="#004AAD" />
      </View>
      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  )

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <Text style={styles.headerSubtitle}>Welcome back, Admin!</Text>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          title="Total Books"
          value={stats.totalBooks.toString()}
          icon="book"
          color={['#004AAD', '#0066CC']}
          change="+12%"
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders.toString()}
          icon="cart"
          color={['#2ED1C2', '#00BFA5']}
          change="+28%"
        />
        <StatCard
          title="Active Users"
          value={stats.totalUsers.toLocaleString()}
          icon="account-group"
          color={['#9C27B0', '#673AB7']}
          change="+18%"
        />
        <StatCard
          title="Revenue (USDT)"
          value={`₮${stats.totalRevenue.toLocaleString()}`}
          icon="currency-usd"
          color={['#FF9800', '#F57C00']}
          change="+35%"
        />
      </View>

      {/* Today's Summary */}
      <Card style={styles.summaryCard}>
        <Card.Content>
          <Title>Today's Summary</Title>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Orders</Text>
              <Text style={styles.summaryValue}>{stats.todayOrders}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Revenue</Text>
              <Text style={styles.summaryValue}>₮{stats.todayRevenue}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title>Quick Actions</Title>
          <View style={styles.actionsGrid}>
            <QuickActionButton
              title="Add Book"
              icon="book-plus"
              onPress={() => console.log('Add Book')}
            />
            <QuickActionButton
              title="Create Deal"
              icon="tag-plus"
              onPress={() => console.log('Create Deal')}
            />
            <QuickActionButton
              title="View Orders"
              icon="file-document"
              onPress={() => console.log('View Orders')}
            />
            <QuickActionButton
              title="Analytics"
              icon="chart-line"
              onPress={() => console.log('Analytics')}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Recent Activity */}
      <Card style={styles.activityCard}>
        <Card.Content>
          <Title>Recent Activity</Title>
          <View style={styles.activityItem}>
            <Icon name="cart-check" size={20} color="#2ED1C2" />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>New order #1001 completed</Text>
              <Text style={styles.activityTime}>2 minutes ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <Icon name="book-plus" size={20} color="#004AAD" />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>New book added: "Advanced Physics"</Text>
              <Text style={styles.activityTime}>15 minutes ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <Icon name="account-plus" size={20} color="#9C27B0" />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>New user registered</Text>
              <Text style={styles.activityTime}>1 hour ago</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between'
  },
  statCard: {
    width: '48%',
    marginVertical: 5,
    borderRadius: 12,
    elevation: 4
  },
  gradient: {
    borderRadius: 12,
    padding: 15
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  changeBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2
  },
  changeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold'
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5
  },
  statTitle: {
    color: '#ffffff',
    fontSize: 14,
    opacity: 0.9
  },
  summaryCard: {
    margin: 10,
    borderRadius: 12,
    elevation: 4
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center'
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 5
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  actionsCard: {
    margin: 10,
    borderRadius: 12,
    elevation: 4
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 15
  },
  actionButton: {
    width: '48%',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    marginVertical: 5,
    alignItems: 'center'
  },
  actionIcon: {
    marginBottom: 8
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#004AAD'
  },
  activityCard: {
    margin: 10,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 4
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10
  },
  activityContent: {
    flex: 1,
    marginLeft: 10
  },
  activityText: {
    fontSize: 14,
    color: '#333333'
  },
  activityTime: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2
  }
})

export default DashboardScreen