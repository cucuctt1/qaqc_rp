"""Run the current PHP integration runner for TC-069 on disposable MariaDB."""

import os
from pathlib import Path
import shutil
import subprocess

from verify_local_payout_and_vietqr import PORT, SQL, main


PHP = Path(r"C:\xampp\php\php.exe")


def verify_integration(args, db_env, password, tmp):
    schema = SQL.read_bytes()
    # The official runner guards the database name. Rename only the two header
    # statements for this import into the same disposable server.
    for original, replacement in (
        (b"CREATE DATABASE IF NOT EXISTS db_localtour ", b"CREATE DATABASE IF NOT EXISTS db_localtour_qa "),
        (b"USE db_localtour;", b"USE db_localtour_qa;"),
    ):
        assert schema.count(original) == 1
        schema = schema.replace(original, replacement, 1)
    subprocess.run(args, env=db_env, input=schema, check=True, timeout=90,
                   stdout=subprocess.DEVNULL)

    app = tmp / "integration"
    source = Path("LocalTour_Project")
    shutil.copytree(source / "src", app / "src", ignore=shutil.ignore_patterns(".env", ".env.*", "storage", "uploads"))
    shutil.copytree(source / "tests" / "automated", app / "tests" / "automated")
    env = dict(os.environ, APP_ENV="local", APP_DEBUG="false", DB_HOST="127.0.0.1",
               DB_PORT=PORT, DB_DATABASE="db_localtour_qa", DB_USERNAME="root",
               DB_PASSWORD=password)
    result = subprocess.run([str(PHP), "tests/automated/run.php", "--db"],
                            cwd=app, env=env, timeout=40, capture_output=True)
    output = result.stdout.decode("utf-8", "replace")
    print(output, end="")
    print(f"TC069_PHP_EXIT={result.returncode}")
    result.check_returncode()
    assert "PASS QA database connection and schema" in output
    assert "PASS QA catalog stored procedures return seeded rows" in output
    assert "10 pass, 0 fail" in output

    catalog_check = r"""
    require 'src/core/bootstrap.php';
    $model = new App\Models\TourListModel();
    $result = $model->search('', null, null, App\Models\TourListModel::DEFAULT_SORT);
    $expected = (int) Core\Database::connection()->query(
        "SELECT COUNT(*) FROM tours t JOIN providers p ON p.id=t.provider_id
         JOIN users u ON u.id=p.user_id
         WHERE t.approval_status='approved' AND t.revision_of IS NULL
           AND p.approval_status='approved' AND u.status='active'"
    )->fetchColumn();
    $ids = array_column($result, 'tour_id');
    printf("TC069 catalog: %d rows, %d unique IDs, %d expected public tours\n",
        count($result), count(array_unique($ids)), $expected);
    exit($expected > 0 && count($result) === $expected
        && count($ids) === $expected && count(array_unique($ids)) === $expected ? 0 : 1);
    """
    subprocess.run([str(PHP), "-r", catalog_check], cwd=app, env=env, check=True, timeout=20)
    print("PASS TC069_DISPOSABLE_CONNECTION_SCHEMA_AND_SEEDED_CATALOG")


if __name__ == "__main__":
    main(application_checks=verify_integration)
