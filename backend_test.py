import requests
import sys
import json
from datetime import datetime
import uuid

class MotoTrilhaAPITester:
    def __init__(self, base_url="https://trailride-admin.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.created_event_id = None
        self.created_registration_id = None
        self.test_document = f"12345678{datetime.now().strftime('%H%M%S')}"

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {method} {url}")
        if data:
            print(f"   Data: {json.dumps(data, indent=2)}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, params=params)

            print(f"   Response Status: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {json.dumps(error_data, indent=2)}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_get_events(self):
        """Test getting public events"""
        success, response = self.run_test("Get Public Events", "GET", "events", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} events")
            if len(response) > 0:
                self.created_event_id = response[0]['id']
                print(f"   Using event ID: {self.created_event_id}")
        return success

    def test_admin_login(self):
        """Test admin login"""
        login_data = {
            "email": "jose85.sti57@gmail.com",
            "password": "Trator2020"
        }
        success, response = self.run_test("Admin Login", "POST", "admin/login", 200, data=login_data)
        if success and 'access_token' in response:
            self.token = response['access_token']
            print(f"   Token obtained: {self.token[:20]}...")
        return success

    def test_admin_get_events(self):
        """Test admin get events (requires auth)"""
        return self.run_test("Admin Get Events", "GET", "admin/events", 200)

    def test_create_event(self):
        """Test creating a new event"""
        event_data = {
            "title": f"Test Event {datetime.now().strftime('%H%M%S')}",
            "description": "Test event for API testing",
            "date": "2024-12-31",
            "location": "Test Location",
            "price": 50.0,
            "prefix": "250",
            "status": "published"
        }
        success, response = self.run_test("Create Event", "POST", "admin/events", 200, data=event_data)
        if success and 'id' in response:
            self.created_event_id = response['id']
            print(f"   Created event ID: {self.created_event_id}")
        return success

    def test_create_registration(self):
        """Test creating a registration"""
        if not self.created_event_id:
            print("❌ No event ID available for registration test")
            return False
            
        registration_data = {
            "event_id": self.created_event_id,
            "full_name": "Test User",
            "document": self.test_document,
            "shirt_size": "M",
            "motorcycle_model": "Honda CRF 250",
            "city": "Test City",
            "group": "Test Group"
        }
        success, response = self.run_test("Create Registration", "POST", "registrations", 200, data=registration_data)
        if success and 'id' in response:
            self.created_registration_id = response['id']
            print(f"   Registration number: {response.get('registration_number')}")
            print(f"   Registration ID: {self.created_registration_id}")
        return success

    def test_duplicate_registration(self):
        """Test duplicate registration prevention"""
        if not self.created_event_id:
            print("❌ No event ID available for duplicate registration test")
            return False
            
        registration_data = {
            "event_id": self.created_event_id,
            "full_name": "Test User 2",
            "document": self.test_document,  # Same document as before
            "shirt_size": "G",
            "motorcycle_model": "Yamaha YZ 250",
            "city": "Another City",
            "group": "Another Group"
        }
        # This should fail with 400 status
        return self.run_test("Duplicate Registration", "POST", "registrations", 400, data=registration_data)

    def test_lookup_registration(self):
        """Test registration lookup"""
        if not self.created_event_id:
            print("❌ No event ID available for lookup test")
            return False
            
        params = {"event_id": self.created_event_id}
        return self.run_test("Lookup Registration", "GET", f"registrations/lookup/{self.test_document}", 200, params=params)

    def test_public_registrations(self):
        """Test getting public registrations"""
        if not self.created_event_id:
            print("❌ No event ID available for public registrations test")
            return False
            
        success, response = self.run_test("Public Registrations", "GET", f"registrations/public/{self.created_event_id}", 200)
        
        if success and isinstance(response, list) and len(response) > 0:
            # Test specific changes requested
            registration = response[0]
            
            # Check if 'group' field is present
            if 'group' in registration:
                print("✅ Group field is present in response")
            else:
                print("❌ Group field is missing from response")
                return False
            
            # Check date format (should be DD/MM/YYYY without time)
            if 'created_at' in registration:
                date_str = registration['created_at']
                print(f"   Date format: {date_str}")
                
                # Verify it matches DD/MM/YYYY format (10 characters, no time)
                import re
                if re.match(r'^\d{2}/\d{2}/\d{4}$', date_str):
                    print("✅ Date format is correct (DD/MM/YYYY without time)")
                else:
                    print(f"❌ Date format is incorrect. Expected DD/MM/YYYY, got: {date_str}")
                    return False
            else:
                print("❌ created_at field is missing from response")
                return False
            
            # Verify expected structure
            expected_fields = ['full_name', 'city', 'group', 'created_at', 'payment_status']
            for field in expected_fields:
                if field not in registration:
                    print(f"❌ Missing expected field: {field}")
                    return False
            
            print("✅ All expected fields present and formats correct")
            
        return success

    def test_admin_get_registrations(self):
        """Test admin get registrations"""
        if not self.created_event_id:
            print("❌ No event ID available for admin registrations test")
            return False
            
        return self.run_test("Admin Get Registrations", "GET", f"admin/registrations/{self.created_event_id}", 200)

    def test_update_payment_status(self):
        """Test updating payment status"""
        if not self.created_registration_id:
            print("❌ No registration ID available for payment update test")
            return False
            
        params = {"status": "paid"}
        return self.run_test("Update Payment Status", "PUT", f"admin/registrations/{self.created_registration_id}/payment", 200, params=params)

    def test_payment_config(self):
        """Test getting payment configuration"""
        return self.run_test("Get Payment Config", "GET", "payment-config", 200)

def main():
    print("🏍️  Moto Trilha Barro Preto - API Testing")
    print("=" * 50)
    
    tester = MotoTrilhaAPITester()
    
    # Test sequence
    tests = [
        ("Root Endpoint", tester.test_root_endpoint),
        ("Get Public Events", tester.test_get_events),
        ("Payment Config", tester.test_payment_config),
        ("Admin Login", tester.test_admin_login),
        ("Admin Get Events", tester.test_admin_get_events),
        ("Create Event", tester.test_create_event),
        ("Create Registration", tester.test_create_registration),
        ("Duplicate Registration (should fail)", tester.test_duplicate_registration),
        ("Lookup Registration", tester.test_lookup_registration),
        ("Public Registrations", tester.test_public_registrations),
        ("Admin Get Registrations", tester.test_admin_get_registrations),
        ("Update Payment Status", tester.test_update_payment_status),
    ]
    
    print(f"\n🚀 Running {len(tests)} API tests...\n")
    
    for test_name, test_func in tests:
        try:
            test_func()
        except Exception as e:
            print(f"❌ {test_name} - Exception: {str(e)}")
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())