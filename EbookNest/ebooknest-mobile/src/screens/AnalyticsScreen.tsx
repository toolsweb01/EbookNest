import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions
} from 'react-native'
import { Card, Title } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import {
  LineChart,
  BarChart,
  PieChart,
  ProgressChart,
  ContributionGraph,
  StackedBarChart
} from 'react-native-chart-kit'

const screenWidth = Dimensions.get('window').width

const AnalyticsScreen = () => {
  // Sample data for charts
  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        data: [2000, 4500, 3200, 5600, 4800, 6200],
        strokeWidth: 2,
        color: (opacity = 1) => `#004AAD`
      }
    ]
  }

  const salesData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        data: [65, 85, 45, 95, 75, 55, 85]
      }
    ]
  }

  const categoryData = [
    {
      name: "Business",
      population: 35,
      color: "#004AAD",
      legendFontColor: "#7F7F7F",
      legendFontSize: 12
    },
    {
      name: "Technology",
      population: 25,
      color: "#2ED1C2",
      legendFontColor: "#7F7F7F",
      legendFontSize: 12
    },
    {
      name: "Nursing",
      population: 20,
      color: "#9C27B0",
      legendFontColor: "#7F7F7F",
      legendFontSize: 12
    },
    {
      name: "Psychology",
      population: 15,
      color: "#FF9800",
      legendFontColor: "#7F7F7F",
      legendFontSize: 12
    },
    {
      name: "Science",
      population: 5,
      color: "#4CAF50",
      legendFontColor: "#7F7F7F",
      legendFontSize: 12
    }
  ]

  const performanceData = {
    labels: ["Sales", "Revenue", "Users", "Conversion"],
    data: [0.8, 0.75, 0.9, 0.65]
  }

  const MetricCard = ({ 
    title, 
    value, 
    change, 
    icon, 
    color 
  }: { 
    title: string
    value: string
    change: string
    icon: string
    color: string
  }) => (
    <Card style={styles.metricCard}>
      <Card.Content>
        <View style={styles.metricHeader}>
          <Icon name={icon} size={24} color={color} />
          <View style={[styles.changeBadge, { backgroundColor: color + '20' }]}>
            <Text style={[styles.changeText, { color }]}>{change}</Text>
          </View>
        </View>
        <Title style={styles.metricValue}>{value}</Title>
        <Text style={styles.metricTitle}>{title}</Text>
      </Card.Content>
    </Card>
  )

  const ChartCard = ({ 
    title, 
    children 
  }: { 
    title: string
    children: React.ReactNode
  }) => (
    <Card style={styles.chartCard}>
      <Card.Content>
        <Title style={styles.chartTitle}>{title}</Title>
        {children}
      </Card.Content>
    </Card>
  )

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
        <Text style={styles.headerSubtitle}>Performance & Insights</Text>
      </View>

      {/* Key Metrics */}
      <View style={styles.metricsGrid}>
        <MetricCard
          title="Total Revenue"
          value="₮45,678"
          change="+35%"
          icon="currency-usd"
          color="#004AAD"
        />
        <MetricCard
          title="Total Sales"
          value="1,247"
          change="+28%"
          icon="cart"
          color="#2ED1C2"
        />
        <MetricCard
          title="Conversion Rate"
          value="3.2%"
          change="+12%"
          icon="trending-up"
          color="#9C27B0"
        />
        <MetricCard
          title="Avg Order Value"
          value="₮36.65"
          change="+8%"
          icon="calculator"
          color="#FF9800"
        />
      </View>

      {/* Revenue Trend */}
      <ChartCard title="Revenue Trend (6 Months)">
        <LineChart
          data={revenueData}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            color: (opacity = 1) => `#004AAD`,
            labelColor: (opacity = 1) => `#666666`,
            style: {
              borderRadius: 16
            },
            propsForDots: {
              r: '6',
              strokeWidth: '2',
              stroke: '#004AAD'
            }
          }}
          bezier
          style={styles.chart}
        />
      </ChartCard>

      {/* Weekly Sales */}
      <ChartCard title="Weekly Sales">
        <BarChart
          data={salesData}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            color: (opacity = 1) => `#2ED1C2`,
            labelColor: (opacity = 1) => `#666666`,
            style: {
              borderRadius: 16
            }
          }}
          style={styles.chart}
        />
      </ChartCard>

      {/* Category Distribution */}
      <ChartCard title="Sales by Category">
        <PieChart
          data={categoryData}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 74, 173, ${opacity})`,
            labelColor: (opacity = 1) => `#666666`,
            style: {
              borderRadius: 16
            }
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
          style={styles.chart}
        />
      </ChartCard>

      {/* Performance Overview */}
      <ChartCard title="Performance Overview">
        <ProgressChart
          data={performanceData}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            color: (opacity = 1) => `#004AAD`,
            labelColor: (opacity = 1) => `#666666`,
            style: {
              borderRadius: 16
            }
          }}
          style={styles.chart}
        />
      </ChartCard>

      {/* Top Performing Books */}
      <Card style={styles.topBooksCard}>
        <Card.Content>
          <Title>Top Performing Books</Title>
          <View style={styles.bookList}>
            <View style={styles.bookItem}>
              <View style={styles.bookRank}>
                <Text style={styles.rankText}>1</Text>
              </View>
              <View style={styles.bookDetails}>
                <Text style={styles.bookTitle}>Advanced Business Strategy</Text>
                <Text style={styles.bookAuthor}>Dr. Sarah Johnson</Text>
              </View>
              <View style={styles.bookStats}>
                <Text style={styles.bookRevenue}>₮5,847</Text>
                <Text style={styles.bookSales}>234 sales</Text>
              </View>
            </View>
            
            <View style={styles.bookItem}>
              <View style={styles.bookRank}>
                <Text style={styles.rankText}>2</Text>
              </View>
              <View style={styles.bookDetails}>
                <Text style={styles.bookTitle}>Psychology & Human Behavior</Text>
                <Text style={styles.bookAuthor}>Dr. Emily Watson</Text>
              </View>
              <View style={styles.bookStats}>
                <Text style={styles.bookRevenue}>₮4,667</Text>
                <Text style={styles.bookSales}>203 sales</Text>
              </View>
            </View>
            
            <View style={styles.bookItem}>
              <View style={styles.bookRank}>
                <Text style={styles.rankText}>3</Text>
              </View>
              <View style={styles.bookDetails}>
                <Text style={styles.bookTitle}>Nursing Fundamentals</Text>
                <Text style={styles.bookAuthor}>Prof. Maria Rodriguez</Text>
              </View>
              <View style={styles.bookStats}>
                <Text style={styles.bookRevenue}>₮3,787</Text>
                <Text style={styles.bookSales}>189 sales</Text>
              </View>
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between'
  },
  metricCard: {
    width: '48%',
    marginVertical: 5,
    borderRadius: 12,
    elevation: 4
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  changeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12
  },
  changeText: {
    fontSize: 12,
    fontWeight: 'bold'
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5
  },
  metricTitle: {
    fontSize: 14,
    color: '#666666'
  },
  chartCard: {
    margin: 10,
    borderRadius: 12,
    elevation: 4
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16
  },
  topBooksCard: {
    margin: 10,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 4
  },
  bookList: {
    marginTop: 15
  },
  bookItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  bookRank: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#004AAD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  rankText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14
  },
  bookDetails: {
    flex: 1
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333'
  },
  bookAuthor: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2
  },
  bookStats: {
    alignItems: 'flex-end'
  },
  bookRevenue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  bookSales: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2
  }
})

export default AnalyticsScreen