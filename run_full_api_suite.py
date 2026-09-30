import urllib.request
import urllib.error
import json
import time

base_url = 'http://127.0.0.1:8000'
results = []

def run_test(test_name, method, path, data=None, timeout=40):
    url = base_url + path
    start = time.time()
    req = urllib.request.Request(url, method=method)
    if data:
        req.add_header('Content-Type', 'application/json')
        req.data = json.dumps(data).encode('utf-8')
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            elapsed = int((time.time() - start) * 1000)
            body = json.loads(res.read().decode('utf-8'))
            entry = {
                'name': test_name,
                'method': method,
                'path': path,
                'status': res.status,
                'elapsed_ms': elapsed,
                'success': True,
                'summary': f"Returned {len(body) if isinstance(body, list) else len(body.keys())} items/fields"
            }
            results.append(entry)
            print(f"[PASS] {method} {path} -> HTTP {res.status} ({elapsed}ms)")
            return body
    except urllib.error.HTTPError as e:
        elapsed = int((time.time() - start) * 1000)
        err_msg = e.read().decode('utf-8', errors='ignore')
        entry = {
            'name': test_name,
            'method': method,
            'path': path,
            'status': e.code,
            'elapsed_ms': elapsed,
            'success': False,
            'error': err_msg[:120]
        }
        results.append(entry)
        print(f"[FAIL] {method} {path} -> HTTP {e.code} ({elapsed}ms): {err_msg[:80]}")
        return None
    except Exception as e:
        elapsed = int((time.time() - start) * 1000)
        entry = {
            'name': test_name,
            'method': method,
            'path': path,
            'status': 'ERR',
            'elapsed_ms': elapsed,
            'success': False,
            'error': str(e)
        }
        results.append(entry)
        print(f"[ERR]  {method} {path} -> {e} ({elapsed}ms)")
        return None

print("=================================================================")
print("PRAGATI AI — AUTOMATED REST API AUDIT & TEST SUITE")
print("=================================================================")

# 1. Health
run_test("System Root", "GET", "/")
run_test("Health Check", "GET", "/health")
run_test("LLM Gateway Status", "GET", "/api/llm/status")

# 2. Auth & Profiles
run_test("Officer Sign In", "POST", "/api/auth/login", {
    "email": "priya.patel@mospi.gov.in",
    "role": "FIELD_INVESTIGATOR",
    "zone": "Western Zone - Ahmedabad"
})
run_test("Officer Sign Up / Registration", "POST", "/api/auth/register", {
    "full_name": "Kavita Verma",
    "email": f"kavita.verma.{int(time.time())}@mospi.gov.in",
    "role": "FIELD_INVESTIGATOR",
    "designation": "Field Investigator - Grade II",
    "department": "Field Operations Division (FOD)",
    "region_zone": "Northern Zone - Jaipur"
})
run_test("Competency 4-Domain Radar", "GET", "/api/auth/radar")

# 3. Recommendations
run_test("iGOT Course Recommendations", "GET", "/api/recommendations/igot")

# 4. Supervisor Control Tower
run_test("Supervisor Division Heatmap", "GET", "/api/supervisor/readiness")
run_test("Mandatory Assessment Dispatch", "POST", "/api/supervisor/dispatch", {
    "circular_title": "Mandatory NSS 78th Round Household Survey Protocol Assessment",
    "target_role": "All Field Investigators (Grade I & II)",
    "deadline_hours": 72
})

# 5. Grounded Quiz Synthesis
quiz_res = run_test("Grounded MCQ Generation (MoSPI Manual)", "POST", "/api/quiz/generate", {
    "doc_title": "NSS 78th Round Household Guidelines",
    "question_count": 3,
    "difficulty": "SCENARIO",
    "language": "EN"
}, timeout=45)

# 6. Custom Subject Notes Synthesis
text_quiz_res = run_test("Custom Subject Notes MCQ Synthesis", "POST", "/api/quiz/generate-from-text", {
    "subject_title": "National Accounts & Price Statistics",
    "context_text": "Consumer Price Index (CPI) measures changes over time in the general level of prices of goods and services that a reference population acquires, uses or pays for consumption. CPI numbers are widely used as a macroeconomic indicator of inflation, as a tool by governments and central banks for inflation targeting and for monitoring price stability.",
    "question_count": 2,
    "difficulty": "SCENARIO",
    "language": "EN"
}, timeout=45)

# 7. Quiz Attempt Submission & 35% Certificate Criteria
if quiz_res and "quiz_id" in quiz_res and "questions" in quiz_res and len(quiz_res["questions"]) > 0:
    qid = quiz_res["quiz_id"]
    answers = {}
    for q in quiz_res["questions"]:
        opt_id = q["options"][0]["id"] if q["options"] else "opt_a"
        answers[q["id"]] = opt_id
    run_test("Quiz Submission & Certificate Evaluation", "POST", "/api/quiz/submit", {
        "quiz_id": qid,
        "time_spent_seconds": 180,
        "answers": answers
    })

print("=================================================================")
print(f"RESULTS: Total {len(results)} tests executed.")
passed = sum(1 for r in results if r['success'])
print(f"Passed: {passed}/{len(results)} ({passed*100//len(results)}%)")
print("=================================================================")

with open('api_test_results.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)
print("Saved full report to api_test_results.json")
